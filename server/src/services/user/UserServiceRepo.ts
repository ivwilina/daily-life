import type { User } from "../../entities/User"

/* -------------------------------------------------------------------------- */

export default interface UserServiceRepo {
    getInformation(id: string): Promise<User>;

    modifyInformation(...userInfo: any): Promise<User>;
}
