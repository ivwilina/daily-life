import bcrypt from 'bcrypt';

export type UserEntity = {
    id               : string;
    name             : string;
    username         : string;
    password         : string;
    saltRounds       : number;
    recoveryPin      : string; // Stored as hashed string
    pinExpiredAt     : Date;
    recoveryAttempts : number;
    lastAttemptAt   ?: Date;
    avatar?          : string;
    isActive         : boolean;
    createdAt       ?: Date;
    updatedAt       ?: Date;
};

/* -------------------------------------------------------------------------- */
/* User Class */
/* -------------------------------------------------------------------------- */

export class User {
    private _user: UserEntity;

    constructor(user: UserEntity) {
        this._user = user;
    }

    public get user(): UserEntity {
        return this._user;
    }

    public set user(user: UserEntity) {
        this._user = user;
    }

    public validatePassword(password: string): boolean {
        // Minimum 8 characters, at least 1 uppercase, 1 lowercase, 1 number, 1 special character
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(password);
    }

    public verifyPassword(password: string): boolean {
        return bcrypt.compareSync(password, this._user.password);
    }

    public hashPassword(password: string): string {
        return bcrypt.hashSync(password, this._user.saltRounds);
    }

    public validateRecoveryPin(recoveryPin: number): boolean {
        // Must be exactly 6 digits
        return recoveryPin >= 100000 && recoveryPin <= 999999;
    }

    public verifyRecoveryPin(recoveryPin: number): boolean {
        // Check if PIN is expired
        if (new Date() > this._user.pinExpiredAt) {
            return false;
        }
        // Check if too many attempts
        if (this._user.recoveryAttempts >= 3) {
            return false;
        }
        // Verify the PIN
        return bcrypt.compareSync(recoveryPin.toString(), this._user.recoveryPin);
    }

    public hashRecoveryPin(recoveryPin: number): string {
        return bcrypt.hashSync(recoveryPin.toString(), this._user.saltRounds);
    }

    public extendRecoveryPinExpiration(): void {
        // Extend PIN expiration by 15 days
        const newExpiration = new Date();
        newExpiration.setDate(newExpiration.getDate() + 15);
        this._user.pinExpiredAt = newExpiration;
    }

    public resetRecoveryAttempts(): void {
        this._user.recoveryAttempts = 0;
        delete this._user.lastAttemptAt;
    }
}
