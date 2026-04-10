import AuthServiceRepo from "../../services/auth/AuthServiceRepo";

export default class LogoutController {
    private _authService: AuthServiceRepo;
    
    constructor(authService: AuthServiceRepo) {
        this._authService = authService;
    }

    public async execute(token: string) {
        const result = await this._authService.logout(token);
        if (result) {
            return { success: true, message: "Logout successful" };
        }
        return { success: false, message: "Logout failed" };
    }
}
