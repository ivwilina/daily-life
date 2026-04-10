import { Food, FoodIngredient } from "../../entities/Food";
import FoodServiceRepo from "./FoodServiceRepo";

/* -------------------------------------------------------------------------- */

export default class FoodService implements FoodServiceRepo {
    constructor() {

    }

    getFoods(spaceId: string): Promise<Food[]> {
        throw new Error("Method not implemented.");
    }
    addFood(food: Food): Promise<Food> {
        throw new Error("Method not implemented.");
    }
    updateFood(food: Food): Promise<Food> {
        throw new Error("Method not implemented.");
    }
    deleteFood(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    getFoodIngredients(spaceId: string): Promise<FoodIngredient[]> {
        throw new Error("Method not implemented.");
    }
    addFoodIngredient(foodIngredient: FoodIngredient): Promise<FoodIngredient> {
        throw new Error("Method not implemented.");
    }
    updateFoodIngredient(foodIngredient: FoodIngredient): Promise<FoodIngredient> {
        throw new Error("Method not implemented.");
    }
    deleteFoodIngredient(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
}
