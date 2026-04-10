import { Space } from "../../entities/Space";
import SpaceServiceRepo from "./SpaceServiceRepo";

/* -------------------------------------------------------------------------- */

export default class SpaceService implements SpaceServiceRepo {
    constructor() {

    }

    createSpace(name: string, userId: string): Promise<Space> {
        throw new Error("Method not implemented.");
    }
    updateSpace(space: Space): Promise<Space> {
        throw new Error("Method not implemented.");
    }
    deleteSpace(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    generateInviteCode(): Promise<string> {
        throw new Error("Method not implemented.");
    }
    joinSpace(inviteCode: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    getSpace(userId: string): Promise<Space[]> {
        throw new Error("Method not implemented.");
    }
    leaveSpace(spaceId: string, userId: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
}
