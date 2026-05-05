import { UserEntity } from "../../../domain/entities/User";
import { AuthServiceInterface } from "../../../domain/services/Auth";
import { VerifierUtility } from "../utils/VerifierUtility";

/* -------------------------------------------------------------------------- */

export class AuthService implements AuthServiceInterface {
    private _userData: UserEntity[];

    constructor(userData: UserEntity[]) {
        this._userData = userData;
    }

    public async authenticate(userId: string, password: string): Promise<boolean> {
        const user = this._userData.find(user => user._id === userId);
        if (!user) {
            return false;
        }

        return VerifierUtility.verifyPassword(password, user.password);
    }

    public async register(user: UserEntity): Promise<boolean> {
        const existingUser = this._userData.find(u => u.username === user.username);
        if (existingUser) {
            return false;
        }

        this._userData.push(user);

        return true;
    }
}
