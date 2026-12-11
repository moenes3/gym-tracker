# Gym Tracker

A workout tracker for iPhone, Android and the web, built from one codebase with Expo (React Native).

**Status: Phase 1** — log strength workouts offline: exercise library, sets with weight and reps, "last time" values, rest timer, history.

## Tech stack

| Part | Tool |
| --- | --- |
| App (iOS, Android, web) | Expo SDK 54, React Native, TypeScript, Expo Router |
| Local database | expo-sqlite (works offline) |
| Online backend (Phase 4) | Supabase (accounts and sync) |
| Tests | Jest (`jest-expo` preset) |
| CI | GitHub Actions: version check, type-check, unit tests on every push |

## Project structure

```
app/                     Screens. The file path is the route (Expo Router).
  _layout.tsx            Root: opens the database, sets up navigation
  (tabs)/                Bottom tabs: Workout (index), History, Exercises
  workout/[id].tsx       Logging screen for one workout
  exercise-picker.tsx    Modal to add an exercise to a workout
src/
  db/                    All SQL lives here: migrations, seed, one file per table
  data/                  Built-in exercise list
  components/            Reusable UI pieces (SetRow, ExerciseList, RestTimer…)
  hooks/                 useDbQuery (load data on screen focus), useNow (timers)
  lib/                   Pure helpers: statistics, formatting, grouping (unit-tested)
  theme.ts               Light/dark colours and spacing
  types.ts               Shared types
```

### Design rules

- **Offline first.** Every write goes to the phone's SQLite database immediately. Sync (Phase 4) runs in the background.
- **SQL stays in `src/db/`.** Screens call functions such as `addSet()`, never raw SQL.
- **Pure logic stays in `src/lib/`** with unit tests, so formulas can be checked without a phone.
- **Sync-ready rows.** UUID ids, `updated_at` and soft deletes (`deleted_at`) on every table.
- **Units.** Weight is stored in kg, distance in metres, time in seconds; conversion is only for display.
- **Schema changes** go in a new entry at the end of `src/db/migrations.ts`; shipped migrations are never edited.

## Running the app without a Mac

You need a phone with the free **Expo Go** app (App Store / Google Play).

**Option A — GitHub Codespaces (nothing to install on your computer)**

1. On the repo page: Code → Codespaces → Create codespace on main.
2. In its terminal:
   ```bash
   npm install
   npx expo start --tunnel
   ```
3. Scan the QR code with your phone's camera (iPhone) or with Expo Go (Android).

**Option B — any computer with Node.js 20+**

```bash
npm install
npx expo start        # then scan the QR code, or press w for the web version
```

### Useful commands

```bash
npm test              # unit tests
npm run typecheck     # TypeScript check
npx expo install --fix  # align package versions with the Expo SDK
```

## Roadmap

1. ✅ Strength logging offline (this version)
2. History details, progress charts, estimated 1RM, personal records
3. Cardio: treadmill, pool swimming, cycling
4. Supabase accounts and sync, CSV export, account deletion
5. Publish: web, then Google Play, then App Store (built with EAS, no Mac needed)
