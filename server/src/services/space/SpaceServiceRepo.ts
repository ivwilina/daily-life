import { Space } from "../../entities/Space";

/* -------------------------------------------------------------------------- */

export default interface SpaceServiceRepo {
    createSpace(name: string, userId: string): Promise<Space>;

    updateSpace(space: Space): Promise<Space>;

    deleteSpace(id: string): Promise<boolean>;

    generateInviteCode(): Promise<string>;

    joinSpace(inviteCode: string): Promise<boolean>;

    getSpace(userId: string): Promise<Space[]>;

    leaveSpace(spaceId: string, userId: string): Promise<boolean>;
}
