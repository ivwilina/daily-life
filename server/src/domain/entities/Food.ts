import { UserEntity } from "./User";

/* -------------------------------------------------------------------------- */
/* Food Entity */
/* -------------------------------------------------------------------------- */

export interface FoodEntity {
    _id         : string;
    spaceId     : string;
    createdBy   : UserEntity;
    name        : string;
    description?: string;
    image      ?: string;
    recipe     ?: FoodIngredientEntity[];
    category    : FoodCategory;
    type        : FoodType;
    createdAt  ?: Date;
    updatedAt  ?: Date;
}

export interface FoodIngredientEntity {
    _id      : string;
    createdBy: UserEntity;
    name     : string;
    unit     : FoodUnit;
    quantity : number;
    notes?   : string;
}

export enum FoodCategory {
    MAIN_DISH   = "Đồ ăn chính",
    SNACK       = "Đồ ăn vặt",
    DESSERT     = "Tráng miệng",
    DRINK       = "Đồ uống",
    OTHER       = "Khác"
}

export enum FoodUnit {
    G      = "g",
    ML     = "ml",
    PIECE  = "Miếng",
    PACK   = "Gói",
    JAR    = "Lọ",
    TRAY   = "Khay",
    BOX    = "Hộp",
    BOTTLE = "Chai"
}

export enum FoodType {
    SELF_MADE = "Tự làm",
    STORE_BUY = "Mua ngoài"
}

/* -------------------------------------------------------------------------- */
/* Food Class */
/* -------------------------------------------------------------------------- */

export class Food {
    private _food: FoodEntity;
    constructor() {
        this._food = this.initialize();
    }

    private initialize(): FoodEntity {
        return {
            _id        : '',
            spaceId    : '',
            createdBy  : {} as UserEntity,
            name       : '',
            description: '',
            image      : '',
            recipe     : [],
            category   : FoodCategory.OTHER,
            type       : FoodType.SELF_MADE,
            createdAt  : new Date(),
            updatedAt  : new Date(),
        };
    }

    public get getFood(): FoodEntity {
        return this._food;
    }

    public set setFood(food: FoodEntity) {
        this._food = food;
    }

    public addIngredient(ingredient: FoodIngredient): void {
        if (!this._food.recipe) this._food.recipe = [];
        this._food.recipe.push(ingredient.getFoodIngredient);
        this._food.updatedAt = new Date();
    }

    public removeIngredient(ingredientId: string): void {
        if (this._food.recipe) {
            this._food.recipe = this._food.recipe.filter(ing => ing._id !== ingredientId);
            this._food.updatedAt = new Date();
        }
    }

    public updateCategory(category: FoodCategory): void {
        this._food.category = category;
        this._food.updatedAt = new Date();
    }

    public updateType(type: FoodType): void {
        this._food.type = type;
        this._food.updatedAt = new Date();
    }

    public getIngredientCount(): number {
        return this._food.recipe?.length || 0;
    }
}

export class FoodIngredient {
    private _foodIngredient: FoodIngredientEntity;
    constructor() {
        this._foodIngredient = this.initialize();
    }

    private initialize(): FoodIngredientEntity {
        return {
            _id      : '',
            createdBy: {} as UserEntity,
            name     : '',
            unit     : FoodUnit.G,
            quantity : 0,
            notes    : '',
        };
    }

    public get getFoodIngredient(): FoodIngredientEntity {
        return this._foodIngredient;
    }

    public set setFoodIngredient(foodIngredient: FoodIngredientEntity) {
        this._foodIngredient = foodIngredient;
    }

    public updateQuantity(newQuantity: number): void {
        this._foodIngredient.quantity = newQuantity;
    }

    public isValidQuantity(): boolean {
        return this._foodIngredient.quantity > 0;
    }

    public getFormattedQuantity(): string {
        return `${this._foodIngredient.quantity} ${this._foodIngredient.unit}`;
    }
}

/* -------------------------------------------------------------------------- */
/* Food Order Entity */
/* -------------------------------------------------------------------------- */

export interface FoodOrderEntity {
    _id         : string;
    createdBy   : UserEntity;
    food        : FoodEntity;
    quantity    : number;
    notes      ?: string;
    isCompleted : boolean;
    createdAt   : Date;
    updatedAt   : Date;
}

/* -------------------------------------------------------------------------- */
/* Food Order Class */
/* -------------------------------------------------------------------------- */

export class FoodOrder {
    private _foodOrder: FoodOrderEntity;
    constructor() {
        this._foodOrder = this.initialize();
    }

    private initialize(): FoodOrderEntity {
        return {
            _id        : '',
            createdBy  : {} as UserEntity,
            food       : {} as FoodEntity,
            quantity   : 0,
            notes      : '',
            isCompleted: false,
            createdAt  : new Date(),
            updatedAt  : new Date(),
        };
    }

    public get getFoodOrder(): FoodOrderEntity {
        return this._foodOrder;
    }

    public set setFoodOrder(foodOrder: FoodOrderEntity) {
        this._foodOrder = foodOrder;
    }

    public completeOrder(): void {
        this._foodOrder.isCompleted = true;
        this._foodOrder.updatedAt = new Date();
    }

    public updateQuantity(newQuantity: number): void {
        this._foodOrder.quantity = newQuantity;
        this._foodOrder.updatedAt = new Date();
    }

    public addNotes(notes: string): void {
        this._foodOrder.notes = notes;
        this._foodOrder.updatedAt = new Date();
    }

    public isValidQuantity(): boolean {
        return this._foodOrder.quantity > 0;
    }

    public getOrderStatus(): string {
        return this._foodOrder.isCompleted ? "Completed" : "Pending";
    }
}
