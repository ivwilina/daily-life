import { Todo } from "../entities/Todo";

/* -------------------------------------------------------------------------- */

export interface TodoRepo {
    create(todo: Todo): Promise<Todo>;

    retrieve(id: string): Promise<Todo>;

    retrieveAll(): Promise<Todo[]>;

    update(id: string, todo: Todo): Promise<Todo>;

    delete(id: string): Promise<boolean>;

    search(query: Record<string, string>): Promise<Todo[]>;

    findBySpaceId(spaceId: string): Promise<Todo[]>;

    findByAssignee(userId: string): Promise<Todo[]>;

    findByCreator(userId: string): Promise<Todo[]>;

    findByType(spaceId: string, type: string): Promise<Todo[]>;

    findByMajor(spaceId: string, major: string): Promise<Todo[]>;

    findDueSoon(spaceId: string, days: number): Promise<Todo[]>;

    findOverdue(spaceId: string): Promise<Todo[]>;

    findCompleted(spaceId: string): Promise<Todo[]>;

    findIncomplete(spaceId: string): Promise<Todo[]>;

    findByDateRange(spaceId: string, startDate: Date, endDate: Date): Promise<Todo[]>;

    completeTodo(todoId: string): Promise<Todo>;

    assignTodo(todoId: string, userId: string): Promise<Todo>;

    updateProgress(todoId: string, current: number): Promise<Todo>;
}
