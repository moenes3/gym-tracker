import type { SQLiteDatabase } from 'expo-sqlite';

import { newId, nowIso } from '@/lib/id';
import type { PreviousSet, SetType, WorkoutSet } from '@/types';

interface SetRow extends Omit<WorkoutSet, 'completed'> {
  completed: number;
}

/**
 * All sets of a workout. Exercises come in the order they were added
 * (time of their first set), and sets within an exercise by set number.
 */
export async function listWorkoutSets(db: SQLiteDatabase, workoutId: string): Promise<WorkoutSet[]> {
  const rows = await db.getAllAsync<SetRow>(
    `SELECT
       s.id,
       s.workout_id  AS workoutId,
       s.exercise_id AS exerciseId,
       e.name        AS exerciseName,
       s.set_number  AS setNumber,
       s.reps,
       s.weight_kg   AS weightKg,
       s.set_type    AS setType,
       s.completed
     FROM sets s
     JOIN exercises e ON e.id = s.exercise_id
     WHERE s.workout_id = ? AND s.deleted_at IS NULL
     ORDER BY
       (SELECT MIN(s2.created_at) FROM sets s2
         WHERE s2.workout_id = s.workout_id
           AND s2.exercise_id = s.exercise_id
           AND s2.deleted_at IS NULL),
       s.set_number`,
    [workoutId],
  );
  return rows.map((row) => ({ ...row, completed: row.completed === 1 }));
}

export interface NewSet {
  workoutId: string;
  exerciseId: string;
  reps: number;
  weightKg: number;
  setType?: SetType;
}

/** Adds a set after the exercise's last set in this workout and returns its id. */
export async function addSet(db: SQLiteDatabase, set: NewSet): Promise<string> {
  const id = newId();
  const now = nowIso();
  await db.runAsync(
    `INSERT INTO sets
       (id, workout_id, exercise_id, set_number, reps, weight_kg, set_type, created_at, updated_at)
     VALUES (
       ?, ?, ?,
       (SELECT COALESCE(MAX(set_number), 0) + 1 FROM sets WHERE workout_id = ? AND exercise_id = ?),
       ?, ?, ?, ?, ?)`,
    [
      id, set.workoutId, set.exerciseId,
      set.workoutId, set.exerciseId,
      set.reps, set.weightKg, set.setType ?? 'normal', now, now,
    ],
  );
  return id;
}

export interface SetValues {
  reps: number;
  weightKg: number;
  completed: boolean;
}

export async function updateSet(db: SQLiteDatabase, id: string, values: SetValues): Promise<void> {
  await db.runAsync(
    'UPDATE sets SET reps = ?, weight_kg = ?, completed = ?, updated_at = ? WHERE id = ?',
    [values.reps, values.weightKg, values.completed ? 1 : 0, nowIso(), id],
  );
}

export async function deleteSet(db: SQLiteDatabase, id: string): Promise<void> {
  const now = nowIso();
  await db.runAsync('UPDATE sets SET deleted_at = ?, updated_at = ? WHERE id = ?', [now, now, id]);
}

/**
 * The completed sets of an exercise from the most recent other workout that included it.
 * Shown next to each set as "last time", and used to pre-fill new sets.
 */
export async function getPreviousSets(
  db: SQLiteDatabase,
  exerciseId: string,
  excludeWorkoutId: string,
): Promise<PreviousSet[]> {
  return db.getAllAsync<PreviousSet>(
    `SELECT s.reps, s.weight_kg AS weightKg
     FROM sets s
     WHERE s.exercise_id = ? AND s.completed = 1 AND s.deleted_at IS NULL
       AND s.workout_id = (
         SELECT w.id FROM workouts w
         JOIN sets ws ON ws.workout_id = w.id
         WHERE ws.exercise_id = ? AND ws.completed = 1 AND ws.deleted_at IS NULL
           AND w.deleted_at IS NULL AND w.id != ?
         ORDER BY w.started_at DESC
         LIMIT 1)
     ORDER BY s.set_number`,
    [exerciseId, exerciseId, excludeWorkoutId],
  );
}
