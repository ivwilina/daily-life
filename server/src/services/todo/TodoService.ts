import { Todo } from "../../entities/Todo";
import TodoServiceRepo from "./TodoServiceRepo";

/* -------------------------------------------------------------------------- */

export default class TodoService implements TodoServiceRepo {
    constructor() {

    }

    getTodos(spaceId: string): Promise<Todo[]> {
        throw new Error("Method not implemented.");
    }
    addTodo(todo: Todo): Promise<Todo> {
        throw new Error("Method not implemented.");
    }
    updateTodo(todo: Todo): Promise<Todo> {
        throw new Error("Method not implemented.");
    }
    deleteTodo(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
}
