import { SafeUser } from "./SafeUser";

export type SafeTodoChild = {
    id: string;
    name: string;
    description: string;
    assignedTo: SafeUser[];
    progress: number;  // 0-100 for progress bars
    isComplete: boolean;
    createdAt?: Date;
    updatedAt?: Date;
};

export type SafeTodo = {
    id: string;
    spaceId: string;
    createdBy: SafeUser;
    assignedTo: SafeUser[];
    name: string;
    description: string;
    childTodo?: SafeTodoChild[];
    progress: number;  // 0-100 for progress bars
    type: string;      // Vietnamese enum values
    major: string;     // Vietnamese enum values
    priority: string;  // Vietnamese enum values
    isComplete: boolean;
    dueDate?: Date;
    date: Date;
    status: string;    // Computed status
    createdAt?: Date;
    updatedAt?: Date;
};
