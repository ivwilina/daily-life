import { User } from "../../entities/User";
import AuthServiceRepo from "../../services/auth/AuthServiceRepo";

/* -------------------------------------------------------------------------- */

export default class LoginController {
    private _authService: AuthServiceRepo;
    constructor(
        authService: AuthServiceRepo
    ) {
        this._authService = authService;
    }

    public async execute(username: string, password: string) {
        const result = await this._authService.login(username, password);
        if (result) {
            return {
                success: true,
                message: "Login successful",
                user: result.user,
                token: result.token
            };
        }
        return { success: false, message: "Login failed" };
    }
}
