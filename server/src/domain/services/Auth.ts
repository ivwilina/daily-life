import { UserEntity } from "../entities/User";

/* -------------------------------------------------------------------------- */

export interface LoginCredentials {
    username: string;
    password: string;
}

export interface TokenPair {
    accessToken: string;
    refreshToken: string;
}

export interface AuthServiceInterface {
    authenticate(credentials: LoginCredentials): Promise<boolean>;

    logout(token: string): Promise<void>;

    generateTokens(user: UserEntity): Promise<TokenPair>;

    refreshTokens(refreshToken: string): Promise<TokenPair>;

    validateAccessToken(accessToken: string): Promise<boolean>;

    validateRefreshToken(refreshToken: string): Promise<boolean>;

    getUserFromAccessToken(accessToken: string): Promise<UserEntity | null>;
}
