import { Food, FoodIngredient, FoodOrder } from "../entities/Food";

/* -------------------------------------------------------------------------- */

export interface FoodRepo {
    create(food: Food): Promise<Food>;

    retrieve(id: string): Promise<Food>;

    retrieveAll(): Promise<Food[]>;

    update(id: string, food: Food): Promise<Food>;

    delete(id: string): Promise<boolean>;

    search(query: Record<string, string>): Promise<Food[]>;

    // Food-specific methods
    findBySpaceId(spaceId: string): Promise<Food[]>;

    findByCategory(spaceId: string, category: string): Promise<Food[]>;

    findByType(spaceId: string, type: string): Promise<Food[]>;

    findCompleted(spaceId: string): Promise<Food[]>;

    findIncomplete(spaceId: string): Promise<Food[]>;

    addIngredient(foodId: string, ingredient: FoodIngredient): Promise<Food>;

    removeIngredient(foodId: string, ingredientId: string): Promise<Food>;

    updateIngredient(foodId: string, ingredient: FoodIngredient): Promise<Food>;

    createFoodOrder(foodOrder: FoodOrder): Promise<FoodOrder>;

    getFoodOrders(foodId: string): Promise<FoodOrder[]>;

    updateFoodOrder(orderId: string, foodOrder: FoodOrder): Promise<FoodOrder>;

    completeFoodOrder(orderId: string): Promise<FoodOrder>;
}
