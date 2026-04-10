import { User } from "../../entities/User";

interface SessionData {
    user     : User;
    createdAt: Date;
    expiresAt: Date;
}

export default class SessionStore {
    private sessions: Map<string, SessionData> = new Map();
    private readonly SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

    generateSessionToken(): string {
        return  Math.random().toString(36).substring(2, 15) +
                Math.random().toString(36).substring(2, 15) +
                Date.now().toString(36);
    }

    createSession(user: User): string {
        const token = this.generateSessionToken();
        const now = new Date();
        const expiresAt = new Date(now.getTime() + this.SESSION_DURATION);

        this.sessions.set(token, {
            user,
            createdAt: now,
            expiresAt
        });

        return token;
    }

    getSession(token: string): SessionData | null {
        const session = this.sessions.get(token);

        if (!session) {
            return null;
        }

        if (new Date() > session.expiresAt) {
            this.sessions.delete(token);
            return null;
        }

        return session;
    }

    removeSession(token: string): boolean {
        return this.sessions.delete(token);
    }

    cleanupExpiredSessions(): void {
        const now = new Date();
        for (const [token, session] of this.sessions.entries()) {
            if (now > session.expiresAt) {
                this.sessions.delete(token);
            }
        }
    }

    extendSession(token: string): boolean {
        const session = this.sessions.get(token);
        if (!session) {
            return false;
        }

        session.expiresAt = new Date(Date.now() + this.SESSION_DURATION);
        return true;
    }
}
