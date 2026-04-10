import { Exercise } from "../../entities/Exercise";

/* -------------------------------------------------------------------------- */

export default interface ExerciseServiceRepo {
    getExercises(spaceId: string): Promise<Exercise[]>;

    addExercise(exercise: Exercise): Promise<Exercise>;

    updateExercise(exercise: Exercise): Promise<Exercise>;

    deleteExercise(id: string): Promise<boolean>;
}
