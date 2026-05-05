import { SpaceEntity, SpaceMember, SpacePermission } from "../entities/Space";
import { SafeUserEntity, SafeUserTransformer } from "./SafeUser";

/* -------------------------------------------------------------------------- */

export interface SafeSpaceEntity {
    id: string;
    name: string;
    description?: string;
    avatar?: string;
    createdBy: SafeUserEntity;
    inviteCode: string;
    isActive: boolean;
    maxMembers: number;
    members: SafeSpaceMember[];
    createdAt?: Date;
    updatedAt?: Date;
}

export interface SafeSpaceMember {
    user: SafeUserEntity;
    permission: string;
    joinedAt: Date;
    invitedBy?: SafeUserEntity;
}

export class SafeSpaceTransformer {
    static fromEntity(space: SpaceEntity): SafeSpaceEntity {
        const result: SafeSpaceEntity = {
            id: space._id,
            name: space.name,
            createdBy: SafeUserTransformer.fromEntity(space.createdBy),
            inviteCode: space.inviteCode,
            isActive: space.isActive,
            maxMembers: space.maxMembers,
            members: space.members.map(member => this.transformMember(member))
        };

        if (space.description) result.description = space.description;
        if (space.avatar) result.avatar = space.avatar;
        if (space.createdAt) result.createdAt = space.createdAt;
        if (space.updatedAt) result.updatedAt = space.updatedAt;

        return result;
    }

    static toEntity(safeSpace: SafeSpaceEntity): SpaceEntity {
        const result: SpaceEntity = {
            _id: safeSpace.id,
            name: safeSpace.name,
            createdBy: SafeUserTransformer.toEntity(safeSpace.createdBy),
            inviteCode: safeSpace.inviteCode,
            isActive: safeSpace.isActive,
            maxMembers: safeSpace.maxMembers,
            members: safeSpace.members.map(member => this.reverseTransformMember(member))
        };

        if (safeSpace.description) result.description = safeSpace.description;
        if (safeSpace.avatar) result.avatar = safeSpace.avatar;
        if (safeSpace.createdAt) result.createdAt = safeSpace.createdAt;
        if (safeSpace.updatedAt) result.updatedAt = safeSpace.updatedAt;

        return result;
    }

    static fromEntities(spaces: SpaceEntity[]): SafeSpaceEntity[] {
        return spaces.map(space => this.fromEntity(space));
    }

    static toEntities(safeSpaces: SafeSpaceEntity[]): SpaceEntity[] {
        return safeSpaces.map(safeSpace => this.toEntity(safeSpace));
    }

    private static transformMember(member: SpaceMember): SafeSpaceMember {
        const result: SafeSpaceMember = {
            user: SafeUserTransformer.fromEntity(member.user),
            permission: member.permission,
            joinedAt: member.joinedAt
        };

        if (member.invitedBy) result.invitedBy = SafeUserTransformer.fromEntity(member.invitedBy);

        return result;
    }

    private static reverseTransformMember(safeMember: SafeSpaceMember): SpaceMember {
        const result: SpaceMember = {
            user: SafeUserTransformer.toEntity(safeMember.user),
            permission: safeMember.permission as SpacePermission,
            joinedAt: safeMember.joinedAt
        };

        if (safeMember.invitedBy) result.invitedBy = SafeUserTransformer.toEntity(safeMember.invitedBy);

        return result;
    }
}
