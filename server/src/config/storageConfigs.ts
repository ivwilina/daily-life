import path from "path";

/* -------------------------------------------------------------------------- */

const storageConfigs = {
    userDataPath          : path.join(__dirname, "../../data/user/users.json"),
    spaceDataPath         : path.join(__dirname, "../../data/space/spaces.json"),
    inviteCodeDataPath    : path.join(__dirname, "../../data/space/inviteCodes.json"),
    foodDataPath          : path.join(__dirname, "../../data/food/foods.json"),
    foodIngredientDataPath: path.join(__dirname, "../../data/food/foodIngredients.json"),
    todoDataPath          : path.join(__dirname, "../../data/todo/todos.json"),
    exerciseDataPath      : path.join(__dirname, "../../data/exercise/exercises.json"),

};

export { storageConfigs };
