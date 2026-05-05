export interface ValidatorInterface {
    validatePassword(password: string, passwordRegex: RegExp): boolean;

    validatePin(pin: string): boolean;
}
