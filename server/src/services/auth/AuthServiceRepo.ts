import { User } from "../../entities/User";

/* -------------------------------------------------------------------------- */

export default interface AuthServiceRepo {
    login(username: string, password: string): Promise<{ user: User; token: string } | null>;

    register(userInfo: User): Promise<boolean>;

    changePassword(username: string, oldPassword: string, newPassword: string): Promise<boolean>;

    recoverPassword(username: string, recoveryPin: string): Promise<boolean>;

    logout(token: string): Promise<boolean>;

    validateSession(token: string): Promise<User | null>;

    refreshSession(token: string): Promise<string | null>;
}
