import { UserEntity } from "../entities/User";

/* -------------------------------------------------------------------------- */

export interface AuthServiceInterface {
    authenticate(userId: string, password: string): Promise<boolean>;

    register(user: UserEntity): Promise<boolean>;
}
