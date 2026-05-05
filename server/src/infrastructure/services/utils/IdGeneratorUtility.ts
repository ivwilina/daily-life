import { IdGeneratorInterface } from "../../../domain/services/IdGenerator";

/* -------------------------------------------------------------------------- */

export const IdGeneratorUtility: IdGeneratorInterface = {

    generateId(dataType: string): string {
        const timestamp = Date.now();
        const random = Math.random().toString(36).substring(2, 11);
        return `${dataType}${timestamp}${random}`;
    }

}
