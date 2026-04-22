export type SafeUser = {
    id: string;
    name: string;
    username: string;
    avatar?: string;
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
};
