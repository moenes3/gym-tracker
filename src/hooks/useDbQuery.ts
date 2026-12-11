import { useFocusEffect } from 'expo-router';
import { useSQLiteContext, type SQLiteDatabase } from 'expo-sqlite';
import { useCallback, useState } from 'react';

/**
 * Runs a database query whenever the screen comes into focus or a dependency changes,
 * and returns its result plus `reload` to run it again after a write.
 *
 * @param query reads from the database and returns the screen's data
 * @param deps  values the query depends on (like a search term); a change re-runs it
 */
export function useDbQuery<T>(query: (db: SQLiteDatabase) => Promise<T>, deps: readonly unknown[] = []) {
  const db = useSQLiteContext();
  const [data, setData] = useState<T | undefined>(undefined);
  const [error, setError] = useState<Error | null>(null);

  const reload = useCallback(async () => {
    try {
      setData(await query(db));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e : new Error(String(e)));
    }
    // `query` is usually an inline function, so it is left out on purpose: `deps` lists what it uses.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [db, ...deps]);

  useFocusEffect(
    useCallback(() => {
      void reload();
    }, [reload]),
  );

  return { data, error, reload };
}
