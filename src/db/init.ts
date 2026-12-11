import type { SQLiteDatabase } from 'expo-sqlite';

import { STARTER_EXERCISES } from '@/data/starterExercises';
import { nowIso } from '@/lib/id';
import { migrate } from './migrations';

/** Runs once when the app opens, before any screen is shown. */
export async function initDatabase(db: SQLiteDatabase): Promise<void> {
  await migrate(db);
  await seedExercises(db);
}

/**
 * Inserts the built-in exercises. INSERT OR IGNORE skips ids that already exist,
 * so this is safe on every start and adds new starter exercises after an app update.
 */
async function seedExercises(db: SQLiteDatabase): Promise<void> {
  const now = nowIso();
  await db.withTransactionAsync(async () => {
    for (const exercise of STARTER_EXERCISES) {
      await db.runAsync(
        `INSERT OR IGNORE INTO exercises
           (id, name, category, primary_muscle, equipment, created_at, updated_at)
         VALUES (?, ?, 'strength', ?, ?, ?, ?)`,
        [exercise.id, exercise.name, exercise.primaryMuscle, exercise.equipment, now, now],
      );
    }
  });
}
