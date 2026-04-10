type User = {
    id          : string;
    name        : string;
    username    : string;
    password    : string;
    saltRounds  : number;
    recoveryPin : string;
    createdAt  ?: Date;
    updatedAt  ?: Date;
};

export type {
    User
}
