import type { Equipment, MuscleGroup } from '@/types';

export interface StarterExercise {
  /** Fixed id, the same on every device, so seeding twice or syncing never creates duplicates. */
  id: string;
  name: string;
  primaryMuscle: MuscleGroup;
  equipment: Equipment;
}

/**
 * The built-in exercise library. Kept small and common for Phase 1;
 * the full open-source list (free-exercise-db, about 800 exercises) can be imported later.
 * To add one: append an entry with a new, unique id. Never change an existing id.
 */
export const STARTER_EXERCISES: StarterExercise[] = [
  // Chest
  { id: 'ex-barbell-bench-press', name: 'Barbell Bench Press', primaryMuscle: 'chest', equipment: 'barbell' },
  { id: 'ex-incline-dumbbell-press', name: 'Incline Dumbbell Press', primaryMuscle: 'chest', equipment: 'dumbbell' },
  { id: 'ex-dumbbell-fly', name: 'Dumbbell Fly', primaryMuscle: 'chest', equipment: 'dumbbell' },
  { id: 'ex-cable-crossover', name: 'Cable Crossover', primaryMuscle: 'chest', equipment: 'cable' },
  { id: 'ex-chest-press-machine', name: 'Chest Press Machine', primaryMuscle: 'chest', equipment: 'machine' },
  { id: 'ex-push-up', name: 'Push-up', primaryMuscle: 'chest', equipment: 'bodyweight' },

  // Back
  { id: 'ex-deadlift', name: 'Deadlift', primaryMuscle: 'back', equipment: 'barbell' },
  { id: 'ex-barbell-row', name: 'Barbell Row', primaryMuscle: 'back', equipment: 'barbell' },
  { id: 'ex-one-arm-dumbbell-row', name: 'One-Arm Dumbbell Row', primaryMuscle: 'back', equipment: 'dumbbell' },
  { id: 'ex-lat-pulldown', name: 'Lat Pulldown', primaryMuscle: 'back', equipment: 'cable' },
  { id: 'ex-seated-cable-row', name: 'Seated Cable Row', primaryMuscle: 'back', equipment: 'cable' },
  { id: 'ex-pull-up', name: 'Pull-up', primaryMuscle: 'back', equipment: 'bodyweight' },

  // Legs
  { id: 'ex-back-squat', name: 'Back Squat', primaryMuscle: 'legs', equipment: 'barbell' },
  { id: 'ex-front-squat', name: 'Front Squat', primaryMuscle: 'legs', equipment: 'barbell' },
  { id: 'ex-romanian-deadlift', name: 'Romanian Deadlift', primaryMuscle: 'legs', equipment: 'barbell' },
  { id: 'ex-hip-thrust', name: 'Hip Thrust', primaryMuscle: 'legs', equipment: 'barbell' },
  { id: 'ex-leg-press', name: 'Leg Press', primaryMuscle: 'legs', equipment: 'machine' },
  { id: 'ex-leg-extension', name: 'Leg Extension', primaryMuscle: 'legs', equipment: 'machine' },
  { id: 'ex-lying-leg-curl', name: 'Lying Leg Curl', primaryMuscle: 'legs', equipment: 'machine' },
  { id: 'ex-standing-calf-raise', name: 'Standing Calf Raise', primaryMuscle: 'legs', equipment: 'machine' },
  { id: 'ex-walking-lunge', name: 'Walking Lunge', primaryMuscle: 'legs', equipment: 'dumbbell' },
  { id: 'ex-bulgarian-split-squat', name: 'Bulgarian Split Squat', primaryMuscle: 'legs', equipment: 'dumbbell' },

  // Shoulders
  { id: 'ex-overhead-press', name: 'Overhead Press', primaryMuscle: 'shoulders', equipment: 'barbell' },
  { id: 'ex-seated-dumbbell-press', name: 'Seated Dumbbell Press', primaryMuscle: 'shoulders', equipment: 'dumbbell' },
  { id: 'ex-lateral-raise', name: 'Lateral Raise', primaryMuscle: 'shoulders', equipment: 'dumbbell' },
  { id: 'ex-rear-delt-fly', name: 'Rear Delt Fly', primaryMuscle: 'shoulders', equipment: 'dumbbell' },
  { id: 'ex-face-pull', name: 'Face Pull', primaryMuscle: 'shoulders', equipment: 'cable' },

  // Arms
  { id: 'ex-barbell-curl', name: 'Barbell Curl', primaryMuscle: 'arms', equipment: 'barbell' },
  { id: 'ex-hammer-curl', name: 'Hammer Curl', primaryMuscle: 'arms', equipment: 'dumbbell' },
  { id: 'ex-preacher-curl-machine', name: 'Preacher Curl Machine', primaryMuscle: 'arms', equipment: 'machine' },
  { id: 'ex-triceps-pushdown', name: 'Triceps Pushdown', primaryMuscle: 'arms', equipment: 'cable' },
  { id: 'ex-overhead-triceps-extension', name: 'Overhead Triceps Extension', primaryMuscle: 'arms', equipment: 'dumbbell' },
  { id: 'ex-dips', name: 'Dips', primaryMuscle: 'arms', equipment: 'bodyweight' },

  // Core
  { id: 'ex-hanging-leg-raise', name: 'Hanging Leg Raise', primaryMuscle: 'core', equipment: 'bodyweight' },
  { id: 'ex-cable-crunch', name: 'Cable Crunch', primaryMuscle: 'core', equipment: 'cable' },
  { id: 'ex-ab-wheel-rollout', name: 'Ab Wheel Rollout', primaryMuscle: 'core', equipment: 'bodyweight' },
  { id: 'ex-russian-twist', name: 'Russian Twist', primaryMuscle: 'core', equipment: 'bodyweight' },
];
