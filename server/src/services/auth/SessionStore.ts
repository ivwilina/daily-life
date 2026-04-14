import { User } from "../../entities/User";

interface SessionData {
    user     : User;
    createdAt: Date;
    expiresAt: Date;
}

export default class SessionStore {
    private sessions: Map<string, SessionData> = new Map();
    private readonly SESSION_DURATION = 72 * 60 * 60 * 1000; // 24 hours

    public generateSessionToken(): string {
        return  Math.random().toString(36).substring(2, 15) +
                Math.random().toString(36).substring(2, 15) +
                Date.now().toString(36);
    }

    public createSession(user: User): string {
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

    public getSession(token: string): SessionData | null {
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

    public removeSession(token: string): boolean {
        return this.sessions.delete(token);
    }

    public cleanupExpiredSessions(): void {
        const now = new Date();
        for (const [token, session] of this.sessions.entries()) {
            if (now > session.expiresAt) {
                this.sessions.delete(token);
            }
        }
    }

    public extendSession(token: string): boolean {
        const session = this.sessions.get(token);
        if (!session) {
            return false;
        }

        session.expiresAt = new Date(Date.now() + this.SESSION_DURATION);
        return true;
    }
}
