type Food = {
    id          : string;
    createdBy   : string;
    name        : string;
    recipe      : FoodIngredient[];
    isComplete  : boolean;
    date        : Date;
    createdAt  ?: Date;
    updatedAt  ?: Date;
}

type FoodIngredient = {
    id          : string;
    createdBy   : string;
    name        : string;
    unit        : FoodUnit;
    quantity    : number;
    date        : Date;
    createdAt  ?: Date;
    updatedAt  ?: Date;
}

enum FoodUnit {
    G      = "g",
    ML     = "ml",
    PIECE  = "Miếng",
    PACK   = "Gói",
    JAR    = "Lọ",
    TRAY   = "Khay",
    BOX    = "Hộp",
    BOTTLE = "Chai"
}

export type {
    Food,
    FoodIngredient,
    FoodUnit
};
