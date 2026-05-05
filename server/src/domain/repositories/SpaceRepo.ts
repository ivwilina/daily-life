import { Space } from "../entities/Space";

/* -------------------------------------------------------------------------- */

export interface SpaceRepo {
    create(space: Space): Promise<Space>;

    retrieve(id: string): Promise<Space>;

    retrieveAll(): Promise<Space[]>;

    update(id: string, space: Space): Promise<Space>;

    delete(id: string): Promise<boolean>;

    search(query: Record<string, string>): Promise<Space[]>;

    findByInviteCode(inviteCode: string): Promise<Space>;

    findByMember(userId: string): Promise<Space[]>;

    addMember(spaceId: string, userId: string, permission: string): Promise<Space>;

    removeMember(spaceId: string, userId: string): Promise<Space>;

    updateMemberPermission(spaceId: string, userId: string, permission: string): Promise<Space>;
}
