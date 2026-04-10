import { Food, FoodIngredient } from "../../entities/Food";

/* -------------------------------------------------------------------------- */

export default interface FoodServiceRepo {
    getFoods(spaceId: string): Promise<Food[]>;

    addFood(food: Food): Promise<Food>;

    updateFood(food: Food): Promise<Food>;

    deleteFood(id: string): Promise<boolean>;

    getFoodIngredients(spaceId: string): Promise<FoodIngredient[]>;

    addFoodIngredient(foodIngredient: FoodIngredient): Promise<FoodIngredient>;

    updateFoodIngredient(foodIngredient: FoodIngredient): Promise<FoodIngredient>;

    deleteFoodIngredient(id: string): Promise<boolean>;
}
