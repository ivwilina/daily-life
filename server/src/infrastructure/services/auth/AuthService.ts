import { UserEntity } from "../../../domain/entities/User";
import { AuthServiceInterface, LoginCredentials, TokenPair } from "../../../domain/services/Auth";
import { IdGeneratorUtility } from "../utils/IdGeneratorUtility";
import { VerifierUtility } from "../utils/VerifierUtility";

/* -------------------------------------------------------------------------- */

export class AuthService implements AuthServiceInterface {
    private _userData: UserEntity[];
    private _activeTokens: Map<string, { user: UserEntity; refreshToken: string; expiresAt: Date }>;

    constructor(userData: UserEntity[]) {
        this._userData = userData;
        this._activeTokens = new Map();
    }

    public async authenticate(credentials: LoginCredentials): Promise<boolean> {
        const user = this._userData.find(u => u.username === credentials.username);
        if (!user) {
            return false;
        }

        return VerifierUtility.verifyPassword(credentials.password, user.password);
    }

    public async logout(token: string): Promise<void> {
        this._activeTokens.delete(token);
    }

    public async generateTokens(user: UserEntity): Promise<TokenPair> {
        const accessToken = IdGeneratorUtility.generateId('access');
        const refreshToken = IdGeneratorUtility.generateId('refresh');

        // Store token mapping
        this._activeTokens.set(accessToken, {
            user: user,
            refreshToken: refreshToken,
            expiresAt: new Date(Date.now() + 15 * 60 * 1000) // 15 minutes
        });

        return {
            accessToken: accessToken,
            refreshToken: refreshToken
        };
    }

    public async refreshTokens(refreshToken: string): Promise<TokenPair> {
        // Find token by refresh token
        for (const [accessToken, tokenData] of this._activeTokens.entries()) {
            if (tokenData.refreshToken === refreshToken) {
                // Remove old token
                this._activeTokens.delete(accessToken);

                // Generate new tokens
                return await this.generateTokens(tokenData.user);
            }
        }

        throw new Error('Invalid refresh token');
    }

    public async validateAccessToken(accessToken: string): Promise<boolean> {
        const tokenData = this._activeTokens.get(accessToken);
        if (!tokenData) {
            return false;
        }

        // Check if token is expired
        if (new Date() > tokenData.expiresAt) {
            this._activeTokens.delete(accessToken);
            return false;
        }

        return true;
    }

    public async validateRefreshToken(refreshToken: string): Promise<boolean> {
        for (const tokenData of this._activeTokens.values()) {
            if (tokenData.refreshToken === refreshToken) {
                return true;
            }
        }
        return false;
    }

    public async getUserFromAccessToken(accessToken: string): Promise<UserEntity | null> {
        const tokenData = this._activeTokens.get(accessToken);
        if (!tokenData) {
            return null;
        }

        // Check if token is expired
        if (new Date() > tokenData.expiresAt) {
            this._activeTokens.delete(accessToken);
            return null;
        }

        return tokenData.user;
    }

    // Helper method to get user by username
    private getUserByUsername(username: string): UserEntity | undefined {
        return this._userData.find(u => u.username === username);
    }

    // Helper method to cleanup expired tokens
    private cleanupExpiredTokens(): void {
        const now = new Date();
        for (const [token, tokenData] of this._activeTokens.entries()) {
            if (now > tokenData.expiresAt) {
                this._activeTokens.delete(token);
            }
        }
    }
}
