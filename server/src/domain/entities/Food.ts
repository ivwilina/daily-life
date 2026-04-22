type Food = {
    id          : string;
    spaceId     : string;
    createdBy   : string;
    name        : string;
    description?: string;
    image?      : string;
    recipe      : FoodIngredient[];
    category    : FoodCategory;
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
    notes?      : string;
}

enum FoodCategory {
    BREAKFAST   = "Bữa sáng",
    LUNCH       = "Bữa trưa",
    DINNER      = "Bữa tối",
    SNACK       = "Bữa phụ",
    DESSERT     = "Tráng miệng",
    DRINK       = "Đồ uống",
    OTHER       = "Khác"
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
    FoodIngredient
};

export { FoodCategory, FoodUnit };
