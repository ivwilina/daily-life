import { FoodCategory, FoodEntity, FoodIngredientEntity, FoodOrderEntity, FoodType, FoodUnit } from "../entities/Food";
import { SafeUserEntity, SafeUserTransformer } from "./SafeUser";

/* -------------------------------------------------------------------------- */

export interface SafeFoodEntity {
    id: string;
    spaceId: string;
    createdBy: SafeUserEntity;
    name: string;
    description?: string;
    image?: string;
    recipe?: SafeFoodIngredientEntity[];
    category: string;
    type: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface SafeFoodIngredientEntity {
    id: string;
    createdBy: SafeUserEntity;
    name: string;
    unit: string;
    quantity: number;
    notes?: string;
}

export interface SafeFoodOrderEntity {
    id: string;
    createdBy: SafeUserEntity;
    food: SafeFoodEntity;
    quantity: number;
    notes?: string;
    isCompleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export class SafeFoodTransformer {
    static fromEntity(food: FoodEntity): SafeFoodEntity {
        const result: SafeFoodEntity = {
            id: food._id,
            spaceId: food.spaceId,
            createdBy: SafeUserTransformer.fromEntity(food.createdBy),
            name: food.name,
            category: food.category,
            type: food.type
        };

        if (food.description) result.description = food.description;
        if (food.image) result.image = food.image;
        if (food.recipe) result.recipe = food.recipe.map(ingredient => SafeFoodTransformer.transformIngredient(ingredient));
        if (food.createdAt) result.createdAt = food.createdAt;
        if (food.updatedAt) result.updatedAt = food.updatedAt;

        return result;
    }

    static toEntity(safeFood: SafeFoodEntity): FoodEntity {
        const result: FoodEntity = {
            _id: safeFood.id,
            spaceId: safeFood.spaceId,
            createdBy: SafeUserTransformer.toEntity(safeFood.createdBy),
            name: safeFood.name,
            category: safeFood.category as FoodCategory,
            type: safeFood.type as FoodType
        };

        if (safeFood.description) result.description = safeFood.description;
        if (safeFood.image) result.image = safeFood.image;
        if (safeFood.recipe) result.recipe = safeFood.recipe.map(ingredient => SafeFoodTransformer.reverseTransformIngredient(ingredient));
        if (safeFood.createdAt) result.createdAt = safeFood.createdAt;
        if (safeFood.updatedAt) result.updatedAt = safeFood.updatedAt;

        return result;
    }

    static fromEntities(foods: FoodEntity[]): SafeFoodEntity[] {
        return foods.map(food => this.fromEntity(food));
    }

    static toEntities(safeFoods: SafeFoodEntity[]): FoodEntity[] {
        return safeFoods.map(safeFood => this.toEntity(safeFood));
    }

    private static transformIngredient(ingredient: FoodIngredientEntity): SafeFoodIngredientEntity {
        const result: SafeFoodIngredientEntity = {
            id: ingredient._id,
            createdBy: SafeUserTransformer.fromEntity(ingredient.createdBy),
            name: ingredient.name,
            unit: ingredient.unit,
            quantity: ingredient.quantity
        };

        if (ingredient.notes) result.notes = ingredient.notes;

        return result;
    }

    private static reverseTransformIngredient(safeIngredient: SafeFoodIngredientEntity): FoodIngredientEntity {
        const result: FoodIngredientEntity = {
            _id: safeIngredient.id,
            createdBy: SafeUserTransformer.toEntity(safeIngredient.createdBy),
            name: safeIngredient.name,
            unit: safeIngredient.unit as FoodUnit,
            quantity: safeIngredient.quantity
        };

        if (safeIngredient.notes) result.notes = safeIngredient.notes;

        return result;
    }
}

export class SafeFoodOrderTransformer {
    static fromEntity(order: FoodOrderEntity): SafeFoodOrderEntity {
        const result: SafeFoodOrderEntity = {
            id: order._id,
            createdBy: SafeUserTransformer.fromEntity(order.createdBy),
            food: SafeFoodTransformer.fromEntity(order.food),
            quantity: order.quantity,
            isCompleted: order.isCompleted,
            createdAt: order.createdAt,
            updatedAt: order.updatedAt
        };

        if (order.notes) result.notes = order.notes;

        return result;
    }

    static toEntity(safeOrder: SafeFoodOrderEntity): FoodOrderEntity {
        const result: FoodOrderEntity = {
            _id: safeOrder.id,
            createdBy: SafeUserTransformer.toEntity(safeOrder.createdBy),
            food: SafeFoodTransformer.toEntity(safeOrder.food),
            quantity: safeOrder.quantity,
            isCompleted: safeOrder.isCompleted,
            createdAt: safeOrder.createdAt,
            updatedAt: safeOrder.updatedAt
        };

        if (safeOrder.notes) result.notes = safeOrder.notes;

        return result;
    }

    static fromEntities(orders: FoodOrderEntity[]): SafeFoodOrderEntity[] {
        return orders.map(order => this.fromEntity(order));
    }

    static toEntities(safeOrders: SafeFoodOrderEntity[]): FoodOrderEntity[] {
        return safeOrders.map(safeOrder => this.toEntity(safeOrder));
    }
}
