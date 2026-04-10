type Space = {
    id          : string;
    name        : string;
    description?: string;
    createdBy   : string;
    inviteCode ?: string;
    members     : {
        userId    : string;
        permission: SpacePermission;
    }[];
    createdAt?: Date;
    updatedAt?: Date;
}

enum SpacePermission {
    READ_ONLY = "Chỉ xem",
    MODIFY    = "Chỉnh sửa",
    ADMIN     = "Quản lý"
}

export type {
    Space,
    SpacePermission
};
