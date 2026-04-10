import { Exercise } from "../../entities/Exercise";
import ExerciseServiceRepo from "./ExerciseServiceRepo";

/* -------------------------------------------------------------------------- */

export default class ExerciseService implements ExerciseServiceRepo {
    constructor() {

    }

    getExercises(spaceId: string): Promise<Exercise[]> {
        throw new Error("Method not implemented.");
    }
    addExercise(exercise: Exercise): Promise<Exercise> {
        throw new Error("Method not implemented.");
    }
    updateExercise(exercise: Exercise): Promise<Exercise> {
        throw new Error("Method not implemented.");
    }
    deleteExercise(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
}
