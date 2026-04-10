import { User } from "../../entities/User";
import AuthServiceRepo from "./AuthServiceRepo";
import SessionStore from "./SessionStore";
import bcrypt from "bcrypt";

/* -------------------------------------------------------------------------- */

export default class AuthService implements AuthServiceRepo {
    private users: User[] = [];
    private sessionStore = SessionStore;

    constructor() {
        this.initializeDefaultUser();
    }

    private initializeDefaultUser(): void {
        const defaultUser: User = {
            id: "1",
            name: "Default User",
            username: "admin",
            password: "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj6ukx.LFvG6",
            saltRounds: 12,
            recoveryPin: "1234",
            createdAt: new Date(),
            updatedAt: new Date()
        };
        this.users.push(defaultUser);
    }

    async login(username: string, password: string): Promise<{ user: User; token: string } | null> {
        const user = this.users.find(u => u.username === username);
        if (!user) {
            return null;
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return null;
        }

        const token = this.sessionStore.createSession(user);
        return { user, token };
    }

    async register(userInfo: User): Promise<boolean> {
        const existingUser = this.users.find(u => u.username === userInfo.username);
        if (existingUser) {
            return false;
        }

        const hashedPassword = await bcrypt.hash(userInfo.password, userInfo.saltRounds);
        const newUser: User = {
            ...userInfo,
            password: hashedPassword,
            id: Date.now().toString(),
            createdAt: new Date(),
            updatedAt: new Date()
        };

        this.users.push(newUser);
        return true;
    }

    async changePassword(username: string, oldPassword: string, newPassword: string): Promise<boolean> {
        const user = this.users.find(u => u.username === username);
        if (!user) {
            return false;
        }

        const isValidOldPassword = await bcrypt.compare(oldPassword, user.password);
        if (!isValidOldPassword) {
            return false;
        }

        user.password = await bcrypt.hash(newPassword, user.saltRounds);
        user.updatedAt = new Date();
        return true;
    }

    async recoverPassword(username: string, recoveryPin: string): Promise<boolean> {
        const user = this.users.find(u => u.username === username && u.recoveryPin === recoveryPin);
        if (!user) {
            return false;
        }

        const defaultPassword = "temp123";
        user.password = await bcrypt.hash(defaultPassword, user.saltRounds);
        user.updatedAt = new Date();
        return true;
    }

    async logout(token: string): Promise<boolean> {
        return this.sessionStore.removeSession(token);
    }

    async validateSession(token: string): Promise<User | null> {
        const session = this.sessionStore.getSession(token);
        return session ? session.user : null;
    }

    async refreshSession(token: string): Promise<string | null> {
        const success = this.sessionStore.extendSession(token);
        return success ? token : null;
    }
}
