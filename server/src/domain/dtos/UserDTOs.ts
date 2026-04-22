import { SafeUser } from "./SafeUser";

/* -------------------------------------------------------------------------- */
/* REQUEST DTOs - Input Validation */
/* -------------------------------------------------------------------------- */

export class CreateUserRequest {
    constructor(
        public name: string,
        public username: string,
        public password: string,
        public avatar?: string
    ) {}

    validate(): string[] {
        const errors: string[] = [];
        
        if (!this.name || this.name.trim().length < 2) {
            errors.push("Name must be at least 2 characters long");
        }
        
        if (!this.username || !/^[a-zA-Z0-9_]{3,20}$/.test(this.username)) {
            errors.push("Username must be 3-20 characters, alphanumeric and underscore only");
        }
        
        if (!this.password || !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(this.password)) {
            errors.push("Password must be 8+ characters with uppercase, lowercase, number, and special character");
        }
        
        if (this.avatar && !/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(this.avatar)) {
            errors.push("Avatar must be a valid image URL");
        }
        
        return errors;
    }

    isValid(): boolean {
        return this.validate().length === 0;
    }
}

export class LoginRequest {
    constructor(
        public username: string,
        public password: string
    ) {}

    validate(): string[] {
        const errors: string[] = [];
        
        if (!this.username || this.username.trim().length === 0) {
            errors.push("Username is required");
        }
        
        if (!this.password || this.password.length === 0) {
            errors.push("Password is required");
        }
        
        return errors;
    }

    isValid(): boolean {
        return this.validate().length === 0;
    }
}

export class RecoveryPinRequest {
    constructor(
        public username: string,
        public recoveryPin: number
    ) {}

    validate(): string[] {
        const errors: string[] = [];
        
        if (!this.username || this.username.trim().length === 0) {
            errors.push("Username is required");
        }
        
        if (!this.recoveryPin || this.recoveryPin < 100000 || this.recoveryPin > 999999) {
            errors.push("Recovery PIN must be exactly 6 digits");
        }
        
        return errors;
    }

    isValid(): boolean {
        return this.validate().length === 0;
    }
}

export class UpdateUserRequest {
    constructor(
        public name?: string,
        public avatar?: string
    ) {}

    validate(): string[] {
        const errors: string[] = [];
        
        if (this.name !== undefined && this.name.trim().length < 2) {
            errors.push("Name must be at least 2 characters long");
        }
        
        if (this.avatar !== undefined && this.avatar && !/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(this.avatar)) {
            errors.push("Avatar must be a valid image URL");
        }
        
        return errors;
    }

    isValid(): boolean {
        return this.validate().length === 0;
    }
}

/* -------------------------------------------------------------------------- */
/* RESPONSE DTOs - Output Formatting */
/* -------------------------------------------------------------------------- */

export class UserResponse {
    constructor(
        public user: SafeUser,
        public token?: string,
        public message?: string
    ) {}

    toJSON() {
        const response: any = {
            user: this.user,
            success: true
        };
        
        if (this.token) {
            response.token = this.token;
        }
        
        if (this.message) {
            response.message = this.message;
        }
        
        return response;
    }

    static fromSafeUser(user: SafeUser, token?: string, message?: string): UserResponse {
        return new UserResponse(user, token, message);
    }
}

export class AuthResponse {
    constructor(
        public user: SafeUser,
        public token: string,
        public expiresIn: number
    ) {}

    toJSON() {
        return {
            user: this.user,
            token: this.token,
            expiresIn: this.expiresIn,
            tokenType: "Bearer",
            success: true
        };
    }

    static fromLogin(user: SafeUser, token: string, expiresIn: number = 3600): AuthResponse {
        return new AuthResponse(user, token, expiresIn);
    }
}

export class RecoveryResponse {
    constructor(
        public success: boolean,
        public message: string,
        public recoveryPinGenerated?: boolean,
        public pinExpiresAt?: Date
    ) {}

    toJSON() {
        const response: any = {
            success: this.success,
            message: this.message
        };
        
        if (this.recoveryPinGenerated) {
            response.recoveryPinGenerated = true;
        }
        
        if (this.pinExpiresAt) {
            response.pinExpiresAt = this.pinExpiresAt.toISOString();
        }
        
        return response;
    }

    static pinGenerated(pinExpiresAt: Date): RecoveryResponse {
        return new RecoveryResponse(
            true,
            "Recovery PIN generated successfully",
            true,
            pinExpiresAt
        );
    }

    static passwordReset(): RecoveryResponse {
        return new RecoveryResponse(
            true,
            "Password reset successfully"
        );
    }

    static error(message: string): RecoveryResponse {
        return new RecoveryResponse(
            false,
            message
        );
    }
}

/* -------------------------------------------------------------------------- */
/* TRANSFORMATION DTOs - Data Conversion */
/* -------------------------------------------------------------------------- */

export class UserStatsDTO {
    constructor(
        public userId: string,
        public totalTodos: number,
        public completedTodos: number,
        public overdueTodos: number,
        public completionRate: number,
        public lastActiveDate?: Date
    ) {}

    static fromUserActivity(userId: string, todos: any[]): UserStatsDTO {
        const totalTodos = todos.length;
        const completedTodos = todos.filter(t => t.isComplete).length;
        const overdueTodos = todos.filter(t => t.dueDate && new Date() > t.dueDate && !t.isComplete).length;
        const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;
        
        return new UserStatsDTO(
            userId,
            totalTodos,
            completedTodos,
            overdueTodos,
            completionRate,
            todos.length > 0 ? new Date(Math.max(...todos.map(t => new Date(t.updatedAt || t.createdAt).getTime()))) : undefined
        );
    }
}
