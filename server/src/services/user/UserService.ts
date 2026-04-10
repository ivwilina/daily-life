import { User } from "../../entities/User";
import UserServiceRepo from "./UserServiceRepo";

/* -------------------------------------------------------------------------- */

export default class UserService implements UserServiceRepo {
    constructor() {

    }

    getInformation(id: string): Promise<User> {
        throw new Error("Method not implemented.");
    }
    modifyInformation(...userInfo: any): Promise<User> {
        throw new Error("Method not implemented.");
    }
}
