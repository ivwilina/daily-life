import { AccumulationTaskEntity, ComplexTaskEntity, MonoTaskEntity, TodoEntity, TodoMajor, TodoType } from "../entities/Todo";
import { SafeUserEntity, SafeUserTransformer } from "./SafeUser";

/* -------------------------------------------------------------------------- */

export interface SafeTodoEntity {
    id: string;
    spaceId: string;
    createdBy: SafeUserEntity;
    type: TodoType;
    todoDetails: SafeMonoTaskEntity | SafeAccumulationTaskEntity | SafeComplexTaskEntity;
    major: TodoMajor;
    dueDate?: Date;
    date: Date;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface SafeMonoTaskEntity {
    id: string;
    isCompleted: boolean;
    completedAt?: Date;
    name: string;
    description?: string;
    attachments?: string[];
    assignTo?: SafeUserEntity;
}

export interface SafeAccumulationTaskEntity {
    id: string;
    isCompleted: boolean;
    completedAt?: Date;
    name: string;
    description?: string;
    attachments?: string[];
    assignTo?: SafeUserEntity;
    target: number;
    current: number;
    unit: string;
}

export interface SafeComplexTaskEntity {
    id: string;
    isCompleted: boolean;
    completedAt?: Date;
    name: string;
    description?: string;
    attachments?: string[];
    assignTo?: SafeUserEntity;
    tasks: SafeMonoTaskEntity[];
}

export class SafeTodoTransformer {
    static fromEntity(todo: TodoEntity): SafeTodoEntity {
        const result: SafeTodoEntity = {
            id: todo._id,
            spaceId: todo.spaceId,
            createdBy: SafeUserTransformer.fromEntity(todo.createdBy),
            type: todo.type,
            todoDetails: SafeTodoTransformer.transformTodoDetails(todo.todoDetails, todo.type),
            major: todo.major,
            date: todo.date
        };

        if (todo.dueDate) result.dueDate = todo.dueDate;
        if (todo.createdAt) result.createdAt = todo.createdAt;
        if (todo.updatedAt) result.updatedAt = todo.updatedAt;

        return result;
    }

    static toEntity(safeTodo: SafeTodoEntity): TodoEntity {
        const result: TodoEntity = {
            _id: safeTodo.id,
            spaceId: safeTodo.spaceId,
            createdBy: SafeUserTransformer.toEntity(safeTodo.createdBy),
            type: safeTodo.type,
            todoDetails: SafeTodoTransformer.reverseTransformTodoDetails(safeTodo.todoDetails, safeTodo.type),
            major: safeTodo.major,
            date: safeTodo.date
        };

        if (safeTodo.dueDate) result.dueDate = safeTodo.dueDate;
        if (safeTodo.createdAt) result.createdAt = safeTodo.createdAt;
        if (safeTodo.updatedAt) result.updatedAt = safeTodo.updatedAt;

        return result;
    }

    static fromEntities(todos: TodoEntity[]): SafeTodoEntity[] {
        return todos.map(todo => this.fromEntity(todo));
    }

    static toEntities(safeTodos: SafeTodoEntity[]): TodoEntity[] {
        return safeTodos.map(safeTodo => this.toEntity(safeTodo));
    }

    private static transformTodoDetails(details: MonoTaskEntity | AccumulationTaskEntity | ComplexTaskEntity, type: TodoType): SafeMonoTaskEntity | SafeAccumulationTaskEntity | SafeComplexTaskEntity {
        if (type === TodoType.MONO_TASK) {
            return this.transformMonoTask(details as MonoTaskEntity);
        } else if (type === TodoType.ACCUMULATION) {
            return this.transformAccumulationTask(details as AccumulationTaskEntity);
        } else if (type === TodoType.COMPLEX_TASK) {
            return this.transformComplexTask(details as ComplexTaskEntity);
        }
        throw new Error(`Unknown todo type: ${type}`);
    }

    private static reverseTransformTodoDetails(safeDetails: SafeMonoTaskEntity | SafeAccumulationTaskEntity | SafeComplexTaskEntity, type: TodoType): MonoTaskEntity | AccumulationTaskEntity | ComplexTaskEntity {
        if (type === TodoType.MONO_TASK) {
            return this.reverseTransformMonoTask(safeDetails as SafeMonoTaskEntity);
        } else if (type === TodoType.ACCUMULATION) {
            return this.reverseTransformAccumulationTask(safeDetails as SafeAccumulationTaskEntity);
        } else if (type === TodoType.COMPLEX_TASK) {
            return this.reverseTransformComplexTask(safeDetails as SafeComplexTaskEntity);
        }
        throw new Error(`Unknown todo type: ${type}`);
    }

    private static transformMonoTask(task: MonoTaskEntity): SafeMonoTaskEntity {
        const result: SafeMonoTaskEntity = {
            id: task._id,
            isCompleted: task.isCompleted,
            name: task.name
        };

        if (task.completedAt) result.completedAt = task.completedAt;
        if (task.description) result.description = task.description;
        if (task.attachments) result.attachments = task.attachments;
        if (task.assignTo) result.assignTo = SafeUserTransformer.fromEntity(task.assignTo);

        return result;
    }

    private static reverseTransformMonoTask(safeTask: SafeMonoTaskEntity): MonoTaskEntity {
        const result: MonoTaskEntity = {
            _id: safeTask.id,
            isCompleted: safeTask.isCompleted,
            name: safeTask.name
        };

        if (safeTask.completedAt) result.completedAt = safeTask.completedAt;
        if (safeTask.description) result.description = safeTask.description;
        if (safeTask.attachments) result.attachments = safeTask.attachments;
        if (safeTask.assignTo) result.assignTo = SafeUserTransformer.toEntity(safeTask.assignTo);

        return result;
    }

    private static transformAccumulationTask(task: AccumulationTaskEntity): SafeAccumulationTaskEntity {
        const result: SafeAccumulationTaskEntity = {
            id: task._id,
            isCompleted: task.isCompleted,
            name: task.name,
            target: task.target,
            current: task.current,
            unit: task.unit
        };

        if (task.completedAt) result.completedAt = task.completedAt;
        if (task.description) result.description = task.description;
        if (task.attachments) result.attachments = task.attachments;
        if (task.assignTo) result.assignTo = SafeUserTransformer.fromEntity(task.assignTo);

        return result;
    }

    private static reverseTransformAccumulationTask(safeTask: SafeAccumulationTaskEntity): AccumulationTaskEntity {
        const result: AccumulationTaskEntity = {
            _id: safeTask.id,
            isCompleted: safeTask.isCompleted,
            name: safeTask.name,
            target: safeTask.target,
            current: safeTask.current,
            unit: safeTask.unit
        };

        if (safeTask.completedAt) result.completedAt = safeTask.completedAt;
        if (safeTask.description) result.description = safeTask.description;
        if (safeTask.attachments) result.attachments = safeTask.attachments;
        if (safeTask.assignTo) result.assignTo = SafeUserTransformer.toEntity(safeTask.assignTo);

        return result;
    }

    private static transformComplexTask(task: ComplexTaskEntity): SafeComplexTaskEntity {
        const result: SafeComplexTaskEntity = {
            id: task._id,
            isCompleted: task.isCompleted,
            name: task.name,
            tasks: task.tasks.map(subTask => this.transformMonoTask(subTask))
        };

        if (task.completedAt) result.completedAt = task.completedAt;
        if (task.description) result.description = task.description;
        if (task.attachments) result.attachments = task.attachments;
        if (task.assignTo) result.assignTo = SafeUserTransformer.fromEntity(task.assignTo);

        return result;
    }

    private static reverseTransformComplexTask(safeTask: SafeComplexTaskEntity): ComplexTaskEntity {
        const result: ComplexTaskEntity = {
            _id: safeTask.id,
            isCompleted: safeTask.isCompleted,
            name: safeTask.name,
            tasks: safeTask.tasks.map(subTask => this.reverseTransformMonoTask(subTask))
        };

        if (safeTask.completedAt) result.completedAt = safeTask.completedAt;
        if (safeTask.description) result.description = safeTask.description;
        if (safeTask.attachments) result.attachments = safeTask.attachments;
        if (safeTask.assignTo) result.assignTo = SafeUserTransformer.toEntity(safeTask.assignTo);

        return result;
    }
}
