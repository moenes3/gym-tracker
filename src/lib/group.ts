import type { WorkoutSet } from '@/types';

export interface ExerciseGroup {
  exerciseId: string;
  exerciseName: string;
  sets: WorkoutSet[];
}

/**
 * Groups a workout's sets by exercise, keeping the order of the input
 * (the query returns exercises in the order they were added to the workout).
 */
export function groupByExercise(sets: WorkoutSet[]): ExerciseGroup[] {
  const groups = new Map<string, ExerciseGroup>();
  for (const set of sets) {
    let group = groups.get(set.exerciseId);
    if (!group) {
      group = { exerciseId: set.exerciseId, exerciseName: set.exerciseName, sets: [] };
      groups.set(set.exerciseId, group);
    }
    group.sets.push(set);
  }
  return [...groups.values()];
}
