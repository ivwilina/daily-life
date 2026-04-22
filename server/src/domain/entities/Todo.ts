import { SafeUser } from "../dtos/SafeUser";

/* -------------------------------------------------------------------------- */
/* Todo Entity */
/* -------------------------------------------------------------------------- */

export type TodoEntity = {
    id          : string;
    spaceId     : string;
    createdBy   : string;
    assignedTo  : SafeUser[];
    name        : string;
    description : string;
    childTodo?  : TodoChildEntity[];
    progress   ?: number;
    type        : TodoType;
    major       : TodoMajor;
    priority    : TodoPriority;
    isComplete  : boolean;
    dueDate    ?: Date;
    date        : Date;
    createdAt  ?: Date;
    updatedAt  ?: Date;
}

export type TodoChildEntity = {
    id          : string;
    name        : string;
    description : string;
    assignedTo  : SafeUser[];
    progress   ?: number;
    isComplete  : boolean;
    createdAt  ?: Date;
    updatedAt  ?: Date;
}

export enum TodoType {
    MONO_TASK    = "Việc đơn lẻ",   // Một việc cần hoàn thành
    TARGET       = "Mục tiêu",      // Một mục tiêu cần đạt được (có theo dõi quá trình theo %)
    COMPLEX_TASK = "Việc phức tạp" // Mục tiêu phức tạp cần chia nhỏ (cần hoàn thành tất cả nhiệm vụ con để hoàn thành mục tiêu)
}

export enum TodoPriority {
    LOW      = "Thấp",
    MEDIUM   = "Trung bình",
    HIGH     = "Cao",
    URGENT   = "Khẩn cấp"
}

export enum TodoMajor {
    ASAP       = "Càng sớm càng tốt",
    URGENT     = "Cấp thiết",
    SHORT_TERM = "Ngắn hạn",
    LONG_TERM  = "Dài hạn",
}

/* -------------------------------------------------------------------------- */
/* Todo child class */
/* -------------------------------------------------------------------------- */

export class TodoChild {
    private _child: TodoChildEntity;

    constructor(entity: TodoChildEntity) {
        this._child = entity;
    }

    public get entity(): TodoChildEntity {
        return this._child;
    }

    public set entity(entity: TodoChildEntity) {
        this._child = entity;
    }

    public validateProgress(): boolean {
        if (this._child.progress === undefined) return true;
        return this._child.progress >= 0 && this._child.progress <= 100;
    }

    public updateProgress(progress: number): void {
        if (progress < 0 || progress > 100) {
            throw new Error("Progress must be between 0 and 100");
        }
        this._child.progress = progress;
        this._child.updatedAt = new Date();

        // Auto-complete if progress reaches 100
        if (progress === 100) {
            this._child.isComplete = true;
        }
    }

    public complete(): void {
        this._child.progress = 100;
        this._child.isComplete = true;
        this._child.updatedAt = new Date();
    }

    public assignUser(user: SafeUser): void {
        // Check if user already assigned
        const isAlreadyAssigned = this._child.assignedTo.some(assigned => assigned.id === user.id);
        if (isAlreadyAssigned) {
            throw new Error(`User ${user.name} is already assigned to this child todo`);
        }

        this._child.assignedTo.push(user);
        this._child.updatedAt = new Date();
    }

    public unassignUser(userId: string): void {
        const initialLength = this._child.assignedTo.length;
        this._child.assignedTo = this._child.assignedTo.filter(user => user.id !== userId);

        if (this._child.assignedTo.length === initialLength) {
            throw new Error(`User with ID ${userId} is not assigned to this child todo`);
        }

        this._child.updatedAt = new Date();
    }

    public isAssignedToUser(userId: string): boolean {
        return this._child.assignedTo.some(user => user.id === userId);
    }

    public getAssignedUsers(): SafeUser[] {
        return [...this._child.assignedTo];
    }
}

/* -------------------------------------------------------------------------- */
/* Todo class */
/* -------------------------------------------------------------------------- */

export class Todo {
    private _todo: TodoEntity;
    private _childTodos: TodoChild[] = [];

    constructor(entity: TodoEntity) {
        this._todo = entity;
        // Initialize child todos from entity data
        if (entity.childTodo) {
            this._childTodos = entity.childTodo.map(child => new TodoChild(child));
        }
    }

    public get entity(): TodoEntity {
        // Update entity with current child data
        this._todo.childTodo = this._childTodos.map(child => child.entity);
        return this._todo;
    }

    public set entity(entity: TodoEntity) {
        this._todo = entity;
        if (entity.childTodo) {
            this._childTodos = entity.childTodo.map(child => new TodoChild(child));
        } else {
            this._childTodos = [];
        }
    }

    public get childTodos(): TodoChild[] {
        return [...this._childTodos];
    }

    public validateProgress(): boolean {
        if (this._todo.progress === undefined) return true;
        return this._todo.progress >= 0 && this._todo.progress <= 100;
    }

    public updateProgress(progress: number): void {
        if (progress < 0 || progress > 100) {
            throw new Error("Progress must be between 0 and 100");
        }
        this._todo.progress = progress;
        this._todo.updatedAt = new Date();

        // Auto-complete if progress reaches 100
        if (progress === 100) {
            this._todo.isComplete = true;
        }
    }

    public isOverdue(): boolean {
        if (!this._todo.dueDate || this._todo.isComplete) {
            return false;
        }
        return new Date() > this._todo.dueDate;
    }

    public addChildTodo(child: TodoChildEntity): void {
        // Check for duplicate child ID
        const existingChild = this._childTodos.find(c => c.entity.id === child.id);
        if (existingChild) {
            throw new Error(`Child todo with ID ${child.id} already exists`);
        }

        const newChild = new TodoChild(child);
        this._childTodos.push(newChild);
        this._todo.updatedAt = new Date();

        // Auto-update progress for complex tasks
        if (this._todo.type === TodoType.COMPLEX_TASK) {
            this.calculateAutoProgress();
        }
    }

    public removeChildTodo(childId: string): void {
        const initialLength = this._childTodos.length;
        this._childTodos = this._childTodos.filter(child => child.entity.id !== childId);

        if (this._childTodos.length === initialLength) {
            throw new Error(`Child todo with ID ${childId} not found`);
        }

        this._todo.updatedAt = new Date();

        // Auto-update progress for complex tasks
        if (this._todo.type === TodoType.COMPLEX_TASK) {
            this.calculateAutoProgress();
        }
    }

    public getChildTodo(childId: string): TodoChild | undefined {
        return this._childTodos.find(child => child.entity.id === childId);
    }

    public assignUser(user: SafeUser): void {
        // Check if user already assigned
        const isAlreadyAssigned = this._todo.assignedTo.some(assigned => assigned.id === user.id);
        if (isAlreadyAssigned) {
            throw new Error(`User ${user.name} is already assigned to this todo`);
        }

        this._todo.assignedTo.push(user);
        this._todo.updatedAt = new Date();
    }

    public unassignUser(userId: string): void {
        const initialLength = this._todo.assignedTo.length;
        this._todo.assignedTo = this._todo.assignedTo.filter(user => user.id !== userId);

        if (this._todo.assignedTo.length === initialLength) {
            throw new Error(`User with ID ${userId} is not assigned to this todo`);
        }

        this._todo.updatedAt = new Date();
    }

    public isAssignedToUser(userId: string): boolean {
        return this._todo.assignedTo.some(user => user.id === userId);
    }

    public getAssignedUsers(): SafeUser[] {
        return [...this._todo.assignedTo];
    }

    public calculateAutoProgress(): void {
        if (this._todo.type !== TodoType.COMPLEX_TASK || this._childTodos.length === 0) {
            return;
        }

        const totalProgress = this._childTodos.reduce((sum, child) => {
            return sum + (child.entity.progress || 0);
        }, 0);

        const averageProgress = Math.round(totalProgress / this._childTodos.length);
        this.updateProgress(averageProgress);
    }

    public canComplete(): boolean {
        if (this._todo.type === TodoType.COMPLEX_TASK) {
            return this._childTodos.every(child => child.entity.isComplete);
        }
        return true;
    }

    public complete(): void {
        if (!this.canComplete()) {
            throw new Error("Cannot complete todo: all child todos must be completed first");
        }

        this._todo.progress = 100;
        this._todo.isComplete = true;
        this._todo.updatedAt = new Date();
    }

    public getStatus(): string {
        if (this._todo.isComplete) return "Completed";
        if (this.isOverdue()) return "Overdue";
        if (!this._todo.progress || this._todo.progress === 0) return "Not Started";
        return "In Progress";
    }
}
