import { Session, SessionServiceInterface } from "../../../domain/services/Session";
import { IdGeneratorUtility } from "../utils/IdGeneratorUtility";

/* -------------------------------------------------------------------------- */

export class SessionService implements SessionServiceInterface {
    private _activeSessions: Session[] = [];

    createSession(userId: string): Session {
        const session: Session = {
            userId: userId,
            token: IdGeneratorUtility.generateId('token'),
            refreshToken: IdGeneratorUtility.generateId('refresh'),
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
            createdAt: new Date()
        };

        this._activeSessions.push(session);
        return session;
    }

    validateToken(token: string): boolean {
        const session = this._activeSessions.find(s => s.token === token);
        if (!session) {
            return false;
        }

        // Check if token is expired
        if (new Date() > session.expiresAt) {
            this.revokeSession(token);
            return false;
        }

        return true;
    }

    extendSession(token: string): boolean {
        const session = this._activeSessions.find(s => s.token === token);
        if (session) {
            session.expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // Extend 24 hours
            return true;
        }
        return false;
    }

    revokeSession(token: string): boolean {
        const index = this._activeSessions.findIndex(s => s.token === token);
        if (index !== -1) {
            this._activeSessions.splice(index, 1);
            return true;
        }
        return false;
    }

    revokeAllUserSessions(userId: string): void {
        this._activeSessions = this._activeSessions.filter(session => session.userId !== userId);
    }

    getActiveSessionCount(): number {
        this.cleanupExpiredSessions();
        return this._activeSessions.length;
    }

    cleanupExpiredSessions(): void {
        const now = new Date();
        this._activeSessions = this._activeSessions.filter(session => session.expiresAt > now);
    }

    // Helper method to get session by token
    getSessionByToken(token: string): Session | undefined {
        return this._activeSessions.find(s => s.token === token);
    }

    // Helper method to get user sessions
    getUserSessions(userId: string): Session[] {
        this.cleanupExpiredSessions();
        return this._activeSessions.filter(session => session.userId === userId);
    }
}
