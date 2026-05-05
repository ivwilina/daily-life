import { User } from "../entities/User";

/* -------------------------------------------------------------------------- */

export interface UserRepo {
    create(user: User): Promise<User>;

    retrieve(id: string): Promise<User>;

    retrieveAll(): Promise<User[]>;

    update(id: string, user: User): Promise<User>;

    delete(id: string): Promise<boolean>;

    search(query: Record<string, string>): Promise<User[]>;

    findByUsername(username: string): Promise<User>;

    findByEmail(email: string): Promise<User>;

    updatePassword(userId: string, hashedPassword: string): Promise<User>;

    updateRecoveryPin(userId: string, hashedPin: string, expiresAt: Date): Promise<User>;

    incrementRecoveryAttempts(userId: string): Promise<User>;

    resetRecoveryAttempts(userId: string): Promise<User>;

    deactivateUser(userId: string): Promise<User>;

    activateUser(userId: string): Promise<User>;
}
