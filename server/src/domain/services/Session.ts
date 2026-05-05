export type Session = {
    userId      : string;
    token       : string;
    refreshToken: string;
    expiresAt   : Date;
    createdAt   : Date;
}

export interface SessionServiceInterface {
    createSession(userId: string): Session;

    validateToken(token: string): boolean;

    extendSession(token: string): boolean;

    revokeSession(token: string): boolean;

    revokeAllUserSessions(userId: string): void;

    getActiveSessionCount(): number;

    cleanupExpiredSessions(): void;
}
