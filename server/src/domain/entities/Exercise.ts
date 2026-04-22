export type Exercise = {
    id          : string;
    spaceId     : string;
    createdBy   : string;
    assignedTo  : string[];
    name        : string;
    instruction : string;
    image?      : string;
    time        : number;
    numberOfSets: number;
    timePerSet  : number;
    difficulty  : ExerciseDifficulty;
    isComplete  : boolean;
    date        : Date;
    bodyPart    : BodyPart;
    createdAt  ?: Date;
    updatedAt  ?: Date;
}

export enum ExerciseDifficulty {
    BEGINNER   = "Người mới bắt đầu",
    INTERMEDIATE = "Trung bình",
    ADVANCED   = "Nâng cao",
    EXPERT     = "Chuyên nghiệp"
}

export enum BodyPart {
    CHEST     = "Ngực",
    BACK      = "Lưng",
    SHOULDERS = "Vai",
    ARMS      = "Tay",
    LEGS      = "Chân",
    CORE      = "Cơ bụng",
    HIPS      = "Hông",
    BUTTOCKS  = "Mông",
    CHIN      = "Cằm",
    FULL_BODY = "Toàn thân"
}
