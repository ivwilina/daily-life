import type { Todo } from "../../entities/Todo";

/* -------------------------------------------------------------------------- */

export default interface TodoServiceRepo {
    getTodos(spaceId: string): Promise<Todo[]>;

    addTodo(todo: Todo): Promise<Todo>;

    updateTodo(todo: Todo): Promise<Todo>;

    deleteTodo(id: string): Promise<boolean>;
}
