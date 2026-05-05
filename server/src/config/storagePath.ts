import path from "path";

/* -------------------------------------------------------------------------- */

export const storagePath = {
    user   : path.join(__dirname, '../../data/user.json'),
    space  : path.join(__dirname, '../../data/space.json'),
    todo   : path.join(__dirname, '../../data/todo.json'),
    food   : path.join(__dirname, '../../data/food.json'),
    session: path.join(__dirname, '../../data/session.json'),
    cache  : path.join(__dirname, '../../data/cache.json')
}
