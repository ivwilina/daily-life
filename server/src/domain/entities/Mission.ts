type Mission = {
    id          : string;
    spaceId     : string;
    createdBy   : string;
    assignedTo  : string[];
    name        : string;
    description : string;
    objectives  : MissionObjective[];
    status      : MissionStatus;
    priority    : MissionPriority;
    startDate   : Date;
    dueDate     : Date;
    progress    : number;
    tags        : string[];
    attachments?: MissionAttachment[];
    createdAt  ?: Date;
    updatedAt  ?: Date;
}

type MissionObjective = {
    id          : string;
    title       : string;
    description : string;
    isComplete  : boolean;
    dueDate?    : Date;
    assignedTo  : string[];
}

type MissionAttachment = {
    id          : string;
    name        : string;
    url         : string;
    type        : AttachmentType;
    uploadedBy  : string;
    uploadedAt  : Date;
}

enum MissionStatus {
    PLANNING     = "Lên kế hoạch",
    IN_PROGRESS  = "Đang thực hiện",
    ON_HOLD      = "Tạm dừng",
    COMPLETED    = "Hoàn thành",
    CANCELLED    = "Hủy bỏ"
}

enum MissionPriority {
    LOW          = "Thấp",
    MEDIUM       = "Trung bình",
    HIGH         = "Cao",
    CRITICAL     = "Khẩn cấp"
}

enum AttachmentType {
    FILE         = "Tệp",
    IMAGE        = "Hình ảnh",
    DOCUMENT     = "Tài liệu",
    LINK         = "Liên kết"
}

export type {
    Mission,
    MissionObjective,
    MissionAttachment
};

export { MissionStatus, MissionPriority, AttachmentType };
