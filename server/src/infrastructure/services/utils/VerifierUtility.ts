import bcrypt from 'bcrypt';
import { VerifierInterface } from "../../../domain/services/Verifier";

/* -------------------------------------------------------------------------- */

export const VerifierUtility: VerifierInterface = {
    verifyPassword: (inputPassword: string, storedPassword: string) => {
        return bcrypt.compareSync(inputPassword, storedPassword);
    },
    verifyRecoveryPin: (inputPin: string, storedPin: string) => {
        return bcrypt.compareSync(inputPin, storedPin);
    },
    hashPassword: (password: string, saltRounds: number) => {
        return bcrypt.hashSync(password, saltRounds);
    },
    hashRecoveryPin: (pin: string, saltRounds: number) => {
        return bcrypt.hashSync(pin, saltRounds);
    }
}
