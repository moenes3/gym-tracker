import type { SQLiteDatabase } from 'expo-sqlite';

import type { Equipment, Exercise, ExerciseCategory, MuscleGroup } from '@/types';

/** Row as returned by SQLite (booleans are stored as 0/1). */
interface ExerciseRow {
  id: string;
  name: string;
  category: ExerciseCategory;
  primaryMuscle: MuscleGroup;
  equipment: Equipment;
  instructions: string | null;
  isCustom: number;
  isFavorite: number;
}

const COLUMNS = `
  id, name, category,
  primary_muscle AS primaryMuscle,
  equipment, instructions,
  is_custom AS isCustom,
  is_favorite AS isFavorite`;

function toExercise(row: ExerciseRow): Exercise {
  return { ...row, isCustom: row.isCustom === 1, isFavorite: row.isFavorite === 1 };
}

export interface ExerciseFilter {
  search?: string;
  muscle?: MuscleGroup;
}

/** Exercises matching the filter, favourites first, then alphabetical. */
export async function listExercises(db: SQLiteDatabase, filter: ExerciseFilter = {}): Promise<Exercise[]> {
  const conditions = ['deleted_at IS NULL'];
  const params: string[] = [];

  const search = filter.search?.trim();
  if (search) {
    conditions.push('name LIKE ?');
    params.push(`%${search}%`);
  }
  if (filter.muscle) {
    conditions.push('primary_muscle = ?');
    params.push(filter.muscle);
  }

  const rows = await db.getAllAsync<ExerciseRow>(
    `SELECT ${COLUMNS} FROM exercises
     WHERE ${conditions.join(' AND ')}
     ORDER BY is_favorite DESC, name COLLATE NOCASE`,
    params,
  );
  return rows.map(toExercise);
}
