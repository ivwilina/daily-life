type Exercise = {
    id          : string;
    createdBy   : string;
    name        : string;
    instruction : string;
    time        : number;
    numberOfSets: number;
    timePerSet  : number;
    isComplete  : boolean;
    date        : Date;
    bodyPart    : BodyPart;
    createdAt  ?: Date;
    updatedAt  ?: Date;
}

enum BodyPart {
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

export type {
    Exercise,
    BodyPart
};
