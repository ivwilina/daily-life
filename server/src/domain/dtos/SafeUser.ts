import { UserEntity } from "../entities/User";

/* -------------------------------------------------------------------------- */
export interface SafeUserEntity {
    id: string;
    name: string;
    username: string;
    avatar?: string;
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export class SafeUserTransformer {
    static fromEntity(user: UserEntity): SafeUserEntity {
        const result: SafeUserEntity = {
            id: user._id,
            name: user.name,
            username: user.username,
            isActive: user.isActive
        };

        if (user.avatar) result.avatar = user.avatar;
        if (user.createdAt) result.createdAt = user.createdAt;
        if (user.updatedAt) result.updatedAt = user.updatedAt;

        return result;
    }

    static toEntity(safeUser: SafeUserEntity): UserEntity {
        const result: UserEntity = {
            _id: safeUser.id,
            name: safeUser.name,
            username: safeUser.username,
            password: '', // Not included in safe DTO
            saltRounds: 0, // Not included in safe DTO
            recoveryPin: '', // Not included in safe DTO
            recoveryAttempts: 0, // Not included in safe DTO
            isActive: safeUser.isActive
        };

        if (safeUser.avatar) result.avatar = safeUser.avatar;
        if (safeUser.createdAt) result.createdAt = safeUser.createdAt;
        if (safeUser.updatedAt) result.updatedAt = safeUser.updatedAt;

        return result;
    }

    static fromEntities(users: UserEntity[]): SafeUserEntity[] {
        return users.map(user => this.fromEntity(user));
    }

    static toEntities(safeUsers: SafeUserEntity[]): UserEntity[] {
        return safeUsers.map(safeUser => this.toEntity(safeUser));
    }
}
