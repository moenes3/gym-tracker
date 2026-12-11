// Shared domain types. Database rows use snake_case; these app-facing types use camelCase.

export const MUSCLE_GROUPS = ['chest', 'back', 'legs', 'shoulders', 'arms', 'core'] as const;
export type MuscleGroup = (typeof MUSCLE_GROUPS)[number];

export const EQUIPMENT = ['barbell', 'dumbbell', 'machine', 'cable', 'bodyweight'] as const;
export type Equipment = (typeof EQUIPMENT)[number];

export type ExerciseCategory = 'strength' | 'cardio';
export type SetType = 'warmup' | 'normal' | 'drop' | 'failure';

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  primaryMuscle: MuscleGroup;
  equipment: Equipment;
  instructions: string | null;
  isCustom: boolean;
  isFavorite: boolean;
}

export interface Workout {
  id: string;
  startedAt: string; // ISO 8601
  endedAt: string | null; // null while the workout is in progress
  notes: string | null;
}

/** One set as shown on the workout screen (joined with its exercise name). */
export interface WorkoutSet {
  id: string;
  workoutId: string;
  exerciseId: string;
  exerciseName: string;
  setNumber: number;
  reps: number;
  weightKg: number;
  setType: SetType;
  completed: boolean;
}

/** A set from the last session of an exercise, shown as "what to beat". */
export interface PreviousSet {
  reps: number;
  weightKg: number;
}

/** One finished workout in the history list. Counts and volume include completed sets only. */
export interface WorkoutSummary {
  id: string;
  startedAt: string;
  endedAt: string;
  exerciseCount: number;
  setCount: number;
  volumeKg: number;
}
