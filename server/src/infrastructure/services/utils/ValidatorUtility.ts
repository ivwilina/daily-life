import { ValidatorInterface } from "../../../domain/services/Validator";

/* -------------------------------------------------------------------------- */

export const ValidatorUtility: ValidatorInterface = {
    validatePassword: (inputPassword: string, passwordRegex: RegExp) => {
        return passwordRegex.test(inputPassword);
    },
    validatePin: (inputPin: string) => {
        const pin = parseInt(inputPin);
        if (isNaN(pin)) {
            return false;
        }
        return pin >= 100000 && pin <= 999999;
    }
}
