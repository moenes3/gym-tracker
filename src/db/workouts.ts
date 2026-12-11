import type { SQLiteDatabase } from 'expo-sqlite';

import { newId, nowIso } from '@/lib/id';
import type { Workout, WorkoutSummary } from '@/types';

const COLUMNS = 'id, started_at AS startedAt, ended_at AS endedAt, notes';

/** Creates a workout that starts now and returns its id. */
export async function startWorkout(db: SQLiteDatabase): Promise<string> {
  const id = newId();
  const now = nowIso();
  await db.runAsync(
    'INSERT INTO workouts (id, started_at, created_at, updated_at) VALUES (?, ?, ?, ?)',
    [id, now, now, now],
  );
  return id;
}

export async function getWorkout(db: SQLiteDatabase, id: string): Promise<Workout | null> {
  return db.getFirstAsync<Workout>(
    `SELECT ${COLUMNS} FROM workouts WHERE id = ? AND deleted_at IS NULL`,
    [id],
  );
}

/** The workout in progress (not finished yet), if any. */
export async function getActiveWorkout(db: SQLiteDatabase): Promise<Workout | null> {
  return db.getFirstAsync<Workout>(
    `SELECT ${COLUMNS} FROM workouts
     WHERE ended_at IS NULL AND deleted_at IS NULL
     ORDER BY started_at DESC LIMIT 1`,
  );
}

export async function finishWorkout(db: SQLiteDatabase, id: string): Promise<void> {
  const now = nowIso();
  await db.runAsync('UPDATE workouts SET ended_at = ?, updated_at = ? WHERE id = ?', [now, now, id]);
}

/** Soft-deletes a workout and its sets (see migrations.ts for why rows are marked, not removed). */
export async function deleteWorkout(db: SQLiteDatabase, id: string): Promise<void> {
  const now = nowIso();
  await db.withTransactionAsync(async () => {
    await db.runAsync('UPDATE sets SET deleted_at = ?, updated_at = ? WHERE workout_id = ?', [now, now, id]);
    await db.runAsync('UPDATE workouts SET deleted_at = ?, updated_at = ? WHERE id = ?', [now, now, id]);
  });
}

/** Finished workouts, newest first, with totals of their completed sets. */
export async function listWorkoutSummaries(db: SQLiteDatabase, limit = 100): Promise<WorkoutSummary[]> {
  return db.getAllAsync<WorkoutSummary>(
    `SELECT
       w.id,
       w.started_at AS startedAt,
       w.ended_at   AS endedAt,
       COUNT(DISTINCT s.exercise_id)          AS exerciseCount,
       COUNT(s.id)                            AS setCount,
       COALESCE(SUM(s.reps * s.weight_kg), 0) AS volumeKg
     FROM workouts w
     LEFT JOIN sets s
       ON s.workout_id = w.id AND s.deleted_at IS NULL AND s.completed = 1
     WHERE w.deleted_at IS NULL AND w.ended_at IS NOT NULL
     GROUP BY w.id
     ORDER BY w.started_at DESC
     LIMIT ?`,
    [limit],
  );
}
