import { UserEntity } from "./User";

/* -------------------------------------------------------------------------- */
/* Space Entity */
/* -------------------------------------------------------------------------- */

export interface SpaceEntity {
    _id         : string;
    name        : string;
    description?: string;
    avatar?     : string;
    createdBy   : UserEntity;
    inviteCode  : string;
    isActive    : boolean;
    maxMembers  : number;
    members     : SpaceMember[];
    createdAt  ?: Date;
    updatedAt  ?: Date;
}

export interface SpaceMember {
    user       : UserEntity;
    permission : SpacePermission;
    joinedAt   : Date;
    invitedBy ?: UserEntity;
}

export enum SpacePermission {
    READ_ONLY = "Chỉ xem",
    MODIFY    = "Chỉnh sửa",
}

/* -------------------------------------------------------------------------- */
/* Space Class */
/* -------------------------------------------------------------------------- */

export class Space {
    private _space: SpaceEntity;

    constructor() {
        this._space = this.initSpace();
    }

    private initSpace(): SpaceEntity {
        return {
            _id        : '',
            name       : '',
            description: '',
            avatar     : '',
            createdBy  : {} as UserEntity,
            inviteCode : '',
            isActive   : true,
            maxMembers : 10,
            members    : [],
            createdAt  : new Date(),
            updatedAt  : new Date(),
        };
    }

    public get getSpace(): SpaceEntity {
        return this._space;
    }

    public set setSpace(space: SpaceEntity) {
        this._space = space;
    }

    public addMember(user: UserEntity, permission: SpacePermission, invitedBy: UserEntity): void {
        const newMember: SpaceMember = {
            user: user,
            permission,
            joinedAt: new Date(),
            invitedBy
        };
        this._space.members.push(newMember);
        this._space.updatedAt = new Date();
    }

    public removeMember(userId: string): void {
        this._space.members = this._space.members.filter(member => member.user._id !== userId);
        this._space.updatedAt = new Date();
    }

    public updateMemberPermission(userId: string, permission: SpacePermission): void {
        const member = this._space.members.find(m => m.user._id === userId);
        if (member) {
            member.permission = permission;
            this._space.updatedAt = new Date();
        }
    }

    public isMember(userId: string): boolean {
        return this._space.members.some(member => member.user._id === userId);
    }

    public getMemberCount(): number {
        return this._space.members.length;
    }

    public canAcceptNewMembers(): boolean {
        return this._space.members.length < this._space.maxMembers;
    }

    public generateInviteCode(): string {
        this._space.inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();
        this._space.updatedAt = new Date();
        return this._space.inviteCode;
    }

    public deactivateSpace(): void {
        this._space.isActive = false;
        this._space.updatedAt = new Date();
    }

    public activateSpace(): void {
        this._space.isActive = true;
        this._space.updatedAt = new Date();
    }
}
