import { Platform } from 'react-native';
import type { SQLiteDatabase } from 'expo-sqlite';

// Every table has the same sync columns:
//   id          UUID, created on the device
//   user_id     filled in once the user signs in (Phase 4)
//   updated_at  last change, used to decide which copy wins during sync
//   deleted_at  "soft delete": rows are marked, not removed, so deletions can sync too
//
// Rules: never edit a migration that has shipped; add a new one to the end of the list.
// The database remembers how many have run in PRAGMA user_version.
const MIGRATIONS: string[] = [
  // 1: initial schema
  `
  CREATE TABLE exercises (
    id             TEXT PRIMARY KEY NOT NULL,
    user_id        TEXT,
    name           TEXT NOT NULL,
    category       TEXT NOT NULL CHECK (category IN ('strength', 'cardio')),
    primary_muscle TEXT NOT NULL,
    equipment      TEXT NOT NULL,
    instructions   TEXT,
    is_custom      INTEGER NOT NULL DEFAULT 0,
    is_favorite    INTEGER NOT NULL DEFAULT 0,
    created_at     TEXT NOT NULL,
    updated_at     TEXT NOT NULL,
    deleted_at     TEXT
  );

  CREATE TABLE workouts (
    id         TEXT PRIMARY KEY NOT NULL,
    user_id    TEXT,
    started_at TEXT NOT NULL,
    ended_at   TEXT,
    notes      TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    deleted_at TEXT
  );

  CREATE TABLE sets (
    id          TEXT PRIMARY KEY NOT NULL,
    user_id     TEXT,
    workout_id  TEXT NOT NULL REFERENCES workouts (id),
    exercise_id TEXT NOT NULL REFERENCES exercises (id),
    set_number  INTEGER NOT NULL,
    reps        INTEGER NOT NULL DEFAULT 0,
    weight_kg   REAL NOT NULL DEFAULT 0,
    set_type    TEXT NOT NULL DEFAULT 'normal' CHECK (set_type IN ('warmup', 'normal', 'drop', 'failure')),
    rpe         REAL,
    completed   INTEGER NOT NULL DEFAULT 0,
    created_at  TEXT NOT NULL,
    updated_at  TEXT NOT NULL,
    deleted_at  TEXT
  );
  CREATE INDEX idx_sets_workout ON sets (workout_id);
  CREATE INDEX idx_sets_exercise ON sets (exercise_id);

  -- Used from Phase 3 (cardio); created now so the schema matches the spec.
  CREATE TABLE cardio_sessions (
    id            TEXT PRIMARY KEY NOT NULL,
    user_id       TEXT,
    activity      TEXT NOT NULL CHECK (activity IN ('treadmill', 'swim', 'cycle')),
    started_at    TEXT NOT NULL,
    duration_s    INTEGER NOT NULL,
    distance_m    REAL,
    incline_pct   REAL,
    pool_length_m REAL,
    laps          INTEGER,
    stroke        TEXT,
    resistance    REAL,
    avg_hr        INTEGER,
    calories      INTEGER,
    effort        INTEGER CHECK (effort BETWEEN 1 AND 10),
    notes         TEXT,
    created_at    TEXT NOT NULL,
    updated_at    TEXT NOT NULL,
    deleted_at    TEXT
  );
  CREATE INDEX idx_cardio_started ON cardio_sessions (started_at);
  `,
];

/** Brings the database schema up to date. Safe to call on every app start. */
export async function migrate(db: SQLiteDatabase): Promise<void> {
  // WAL mode makes writes faster on phones; the web (WebAssembly) build doesn't support it.
  if (Platform.OS !== 'web') {
    await db.execAsync('PRAGMA journal_mode = WAL;');
  }
  await db.execAsync('PRAGMA foreign_keys = ON;');

  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const current = row?.user_version ?? 0;

  for (let version = current; version < MIGRATIONS.length; version++) {
    const sql = MIGRATIONS[version];
    if (!sql) continue;
    // Each migration runs in a transaction: it either fully applies or not at all.
    await db.withTransactionAsync(async () => {
      await db.execAsync(sql);
      await db.execAsync(`PRAGMA user_version = ${version + 1}`);
    });
  }
}
