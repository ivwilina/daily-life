import bcrypt from 'bcrypt';

/* -------------------------------------------------------------------------- */
/* User Entity Interface */
/* -------------------------------------------------------------------------- */

export interface UserEntity {
    _id              : string;
    name             : string;
    username         : string;
    password         : string;
    saltRounds       : number;
    recoveryPin      : string; // Stored as hashed string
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

    constructor() {
        this._user = this.initialize();
    }

    private initialize(): UserEntity {
        const saltRounds = Math.floor(Math.random() * 10) + 10; // Random salt rounds between 10 and 20

        return {
            _id: '',
            name: '',
            username: '',
            password: '',
            saltRounds: saltRounds,
            recoveryPin: '',
            recoveryAttempts: 0,
            isActive: true,
        };
    }

    public get getUser(): UserEntity {
        return this._user;
    }

    public set setUser(user: UserEntity) {
        this._user = user;
    }

    public hashPassword(password: string): string {
        return bcrypt.hashSync(password, this._user.saltRounds);
    }

    public hashRecoveryPin(recoveryPin: number): string {
        return bcrypt.hashSync(recoveryPin.toString(), this._user.saltRounds);
    }
}
