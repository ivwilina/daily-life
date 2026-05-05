import { UserEntity } from "./User";

/* -------------------------------------------------------------------------- */
/* Todo Entity */
/* -------------------------------------------------------------------------- */

export interface TodoEntity {
    _id         : string;
    spaceId     : string;
    createdBy   : UserEntity;
    type        : TodoType;
    todoDetails : MonoTaskEntity | AccumulationTaskEntity | ComplexTaskEntity;
    major       : TodoMajor;
    dueDate    ?: Date;
    date        : Date;
    createdAt  ?: Date;
    updatedAt  ?: Date;
}

export interface MonoTaskEntity {
    _id         : string;
    isCompleted : boolean;
    completedAt?: Date;
    name        : string;
    description?: string;
    attachments?: string[];
    assignTo   ?: UserEntity;
}

export interface AccumulationTaskEntity {
    _id         : string;
    isCompleted : boolean;
    completedAt?: Date;
    name        : string;
    description?: string;
    attachments?: string[];
    assignTo   ?: UserEntity;
    target      : number;
    current     : number;
    unit        : string;
}

export interface ComplexTaskEntity {
    _id         : string;
    isCompleted : boolean;
    completedAt?: Date;
    name        : string;
    description?: string;
    attachments?: string[];
    assignTo   ?: UserEntity;
    tasks       : MonoTaskEntity[];
}

export enum TodoType {
    MONO_TASK    = "Việc đơn lẻ",   // Một việc cần hoàn thành
    ACCUMULATION = "Tích lũy",      // Một mục tiêu cần đạt được (có theo dõi quá trình theo %)
    COMPLEX_TASK = "Việc phức tạp" // Mục tiêu phức tạp cần chia nhỏ (cần hoàn thành tất cả nhiệm vụ con để hoàn thành mục tiêu)
}

export enum TodoMajor {
    NOT_THAT_URGENT = "Không khẩn cấp",
    ASAP            = "Càng sớm càng tốt",
    SHORT_TERM      = "Ngắn hạn",
    LONG_TERM       = "Dài hạn",
}

/* -------------------------------------------------------------------------- */
/* Todo classes */
/* -------------------------------------------------------------------------- */

export class Todo {
    private _todo: TodoEntity;

    constructor() {
        this._todo = this.initialize();
    }

    private initialize(): TodoEntity {
        return {
            _id        : '',
            spaceId    : '',
            createdBy  : {} as UserEntity,
            type       : TodoType.MONO_TASK,
            todoDetails: {} as MonoTaskEntity,
            major      : TodoMajor.NOT_THAT_URGENT,
            dueDate    : new Date(),
            date       : new Date(),
            createdAt  : new Date(),
            updatedAt  : new Date(),
        };
    }

    public get getTodo(): TodoEntity {
        return this._todo;
    }

    public set setTodo(todo: TodoEntity) {
        this._todo = todo;
    }

    public completeTodo(): void {
        this._todo.todoDetails.isCompleted = true;
        this._todo.todoDetails.completedAt = new Date();
        this._todo.updatedAt = new Date();
    }

    public assignTo(user: UserEntity): void {
        this._todo.todoDetails.assignTo = user;
        this._todo.updatedAt = new Date();
    }

    public updateDueDate(dueDate: Date): void {
        this._todo.dueDate = dueDate;
        this._todo.updatedAt = new Date();
    }

    public updateMajor(major: TodoMajor): void {
        this._todo.major = major;
        this._todo.updatedAt = new Date();
    }

    public isOverdue(): boolean {
        if (!this._todo.dueDate) return false;
        return new Date() > this._todo.dueDate && !this._todo.todoDetails.isCompleted;
    }

    public getDaysUntilDue(): number {
        if (!this._todo.dueDate) return -1;
        const today = new Date();
        const diffTime = this._todo.dueDate.getTime() - today.getTime();
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }

    public getCompletionPercentage(): number {
        if (this._todo.type === TodoType.MONO_TASK) {
            return this._todo.todoDetails.isCompleted ? 100 : 0;
        } else if (this._todo.type === TodoType.ACCUMULATION) {
            const accTask = this._todo.todoDetails as AccumulationTaskEntity;
            return Math.min((accTask.current / accTask.target) * 100, 100);
        } else if (this._todo.type === TodoType.COMPLEX_TASK) {
            const complexTask = this._todo.todoDetails as ComplexTaskEntity;
            const completed = complexTask.tasks.filter(task => task.isCompleted).length;
            return (completed / complexTask.tasks.length) * 100;
        }
        return 0;
    }

}

export class MonoTask {
    private _monoTask: MonoTaskEntity;

    constructor() {
        this._monoTask = this.initialize();
    }

    private initialize(): MonoTaskEntity {
        return {
            _id        : '',
            isCompleted: false,
            completedAt: new Date(),
            name       : '',
            description: '',
            attachments: [],
            assignTo   : {} as UserEntity,
        };
    }

    public get getMonoTask(): MonoTaskEntity {
        return this._monoTask;
    }

    public set setMonoTask(monoTask: MonoTaskEntity) {
        this._monoTask = monoTask;
    }
}

export class AccumulationTask {
    private _accumulation: AccumulationTaskEntity;

    constructor() {
        this._accumulation = this.initialize();
    }

    private initialize(): AccumulationTaskEntity {
        return {
            _id        : '',
            isCompleted: false,
            completedAt: new Date(),
            name       : '',
            description: '',
            attachments: [],
            assignTo   : {} as UserEntity,
            target     : 0,
            current    : 0,
            unit       : '',
        };
    }

    public get getAccumulation(): AccumulationTaskEntity {
        return this._accumulation;
    }

    public set setAccumulation(accumulation: AccumulationTaskEntity) {
        this._accumulation = accumulation;
    }

    public updateProgress(current: number): void {
        this._accumulation.current = current;

        if (this._accumulation.current >= this._accumulation.target) {
            this._accumulation.isCompleted = true;
            this._accumulation.completedAt = new Date();
        }
    }

    public getProgressStatus(): string {
        return `${this._accumulation.current}/${this._accumulation.target} ${this._accumulation.unit}`;
    }
}

export class ComplexTask {
    private _complexTask: ComplexTaskEntity;

    constructor() {
        this._complexTask = this.initialize();
    }

    private initialize(): ComplexTaskEntity {
        return {
            _id        : '',
            isCompleted: false,
            completedAt: new Date(),
            name       : '',
            description: '',
            attachments: [],
            assignTo   : {} as UserEntity,
            tasks      : [],
        };
    }

    public get getComplexTask(): ComplexTaskEntity {
        return this._complexTask;
    }

    public set setComplexTask(complexTask: ComplexTaskEntity) {
        this._complexTask = complexTask;
    }

    public addSubTask(task: MonoTaskEntity): void {
        this._complexTask.tasks.push(task);

        // Check if all tasks are completed
        if (this._complexTask.tasks.every(t => t.isCompleted)) {
            this._complexTask.isCompleted = true;
            this._complexTask.completedAt = new Date();
        }
    }

    public completeSubTask(taskId: string): void {
        const task = this._complexTask.tasks.find(t => t._id === taskId);
        if (task) {
            task.isCompleted = true;
            task.completedAt = new Date();

            if (this._complexTask.tasks.every(t => t.isCompleted)) {
                this._complexTask.isCompleted = true;
                this._complexTask.completedAt = new Date();
            }
        }
    }

    public getSubTaskCompletionCount(): number {
        return this._complexTask.tasks.filter(task => task.isCompleted).length;
    }
}
