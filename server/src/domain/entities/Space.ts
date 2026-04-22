type Space = {
    id          : string;
    name        : string;
    description?: string;
    avatar?     : string;
    createdBy   : string;
    inviteCode  : string;
    isActive    : boolean;
    maxMembers  : number;
    members     : SpaceMember[];
    createdAt  ?: Date;
    updatedAt  ?: Date;
}

type SpaceMember = {
    userId     : string;
    permission : SpacePermission;
    joinedAt   : Date;
    invitedBy  : string;
}

enum SpacePermission {
    READ_ONLY = "Chỉ xem",
    MODIFY    = "Chỉnh sửa",
    ADMIN     = "Quản lý"
}

enum SpaceType {
    FAMILY    = "Gia đình",
    TEAM      = "Nhóm làm việc",
    COUPLE    = "Cặp đôi",
    FRIENDS   = "Bạn bè",
    PERSONAL  = "Cá nhân"
}

export type {
    Space,
    SpaceMember,
    SpaceType
};

export { SpacePermission };
