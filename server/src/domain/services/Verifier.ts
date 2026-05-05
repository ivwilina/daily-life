export interface VerifierInterface {
    verifyPassword(password: string, token: string): boolean;

    verifyRecoveryPin(pin: string, token: string): boolean;

    hashPassword(password: string, saltRounds: number): string;

    hashRecoveryPin(pin: string, saltRounds: number): string;
}
