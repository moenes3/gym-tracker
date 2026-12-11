import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { RestTimer } from '@/components/RestTimer';
import { SetHeader, SetRow, type SetInput } from '@/components/SetRow';
import { addSet, deleteSet, getPreviousSets, listWorkoutSets, updateSet } from '@/db/sets';
import { deleteWorkout, finishWorkout, getWorkout } from '@/db/workouts';
import { useDbQuery } from '@/hooks/useDbQuery';
import { useNow } from '@/hooks/useNow';
import { confirm } from '@/lib/confirm';
import { formatClock, formatVolume, secondsBetween } from '@/lib/format';
import { groupByExercise, type ExerciseGroup } from '@/lib/group';
import { totalVolume } from '@/lib/stats';
import { spacing, useTheme } from '@/theme';
import type { PreviousSet, WorkoutSet } from '@/types';

/** Default rest between sets, in seconds. Becomes a setting in a later phase. */
const REST_SECONDS = 90;

/**
 * The logging screen. Used for the workout in progress and to view or edit a finished one.
 */
export default function WorkoutScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const db = useSQLiteContext();
  const router = useRouter();
  const theme = useTheme();
  useNow(); // re-renders every second so the workout clock ticks
  const [restEndsAt, setRestEndsAt] = useState<number | null>(null);

  const { data, reload } = useDbQuery(
    async (database) => {
      const workout = await getWorkout(database, id);
      const groups = groupByExercise(await listWorkoutSets(database, id));
      // "Last time" sets for every exercise in this workout, keyed by exercise id.
      const previousEntries = await Promise.all(
        groups.map(async (group) => [group.exerciseId, await getPreviousSets(database, group.exerciseId, id)] as const),
      );
      const previous: Record<string, PreviousSet[]> = Object.fromEntries(previousEntries);
      return { workout, groups, previous };
    },
    [id],
  );

  const stopRest = useCallback(() => setRestEndsAt(null), []);

  if (!data) return null;
  if (!data.workout) {
    return <Text style={[styles.message, { color: theme.textSecondary }]}>This workout no longer exists.</Text>;
  }

  const { workout, groups, previous } = data;
  const inProgress = workout.endedAt === null;
  const elapsed = secondsBetween(workout.startedAt, workout.endedAt);
  const completedSets = groups.flatMap((group) => group.sets).filter((set) => set.completed);

  // --- actions -------------------------------------------------------------

  const saveSet = async (set: WorkoutSet, values: SetInput) => {
    if (values.reps === set.reps && values.weightKg === set.weightKg) return; // nothing changed
    await updateSet(db, set.id, { ...values, completed: set.completed });
    await reload();
  };

  const toggleSet = async (set: WorkoutSet, values: SetInput) => {
    const completed = !set.completed;
    await updateSet(db, set.id, { ...values, completed });
    if (completed && inProgress) setRestEndsAt(Date.now() + REST_SECONDS * 1000);
    await reload();
  };

  const removeSet = async (set: WorkoutSet) => {
    await deleteSet(db, set.id);
    await reload();
  };

  /** New set for an exercise, copying the values of its last set. */
  const addSetTo = async (group: ExerciseGroup) => {
    const last = group.sets.at(-1);
    await addSet(db, {
      workoutId: id,
      exerciseId: group.exerciseId,
      reps: last?.reps ?? 0,
      weightKg: last?.weightKg ?? 0,
    });
    await reload();
  };

  const onFinish = async () => {
    if (completedSets.length === 0) {
      const discard = await confirm('No sets done', 'No set is ticked as done. Discard this workout?', 'Discard');
      if (!discard) return;
      await deleteWorkout(db, id);
    } else {
      await finishWorkout(db, id);
    }
    router.back();
  };

  const onDelete = async () => {
    if (await confirm('Delete workout', 'This removes the workout and all its sets.', 'Delete')) {
      await deleteWorkout(db, id);
      router.back();
    }
  };

  // --- layout --------------------------------------------------------------

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <Stack.Screen options={{ title: inProgress ? 'Workout' : 'Finished workout' }} />

      <View style={[styles.summary, { borderBottomColor: theme.border }]}>
        <Stat label="Time" value={formatClock(elapsed)} />
        <Stat label="Sets done" value={String(completedSets.length)} />
        <Stat label="Volume" value={formatVolume(totalVolume(completedSets))} />
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {groups.map((group) => (
          <View key={group.exerciseId} style={styles.exercise}>
            <Text style={[styles.exerciseName, { color: theme.accent }]}>{group.exerciseName}</Text>
            <SetHeader />
            {group.sets.map((set, index) => (
              <SetRow
                key={set.id}
                position={index + 1}
                set={set}
                previous={previous[group.exerciseId]?.[index]}
                onSave={(values) => saveSet(set, values)}
                onToggleComplete={(values) => toggleSet(set, values)}
                onDelete={() => removeSet(set)}
              />
            ))}
            <Button title="+ Add set" variant="secondary" onPress={() => addSetTo(group)} />
          </View>
        ))}

        <Button
          title="Add exercise"
          variant="secondary"
          onPress={() => router.push({ pathname: '/exercise-picker', params: { workoutId: id } })}
        />
        {inProgress ? (
          <Button title="Finish workout" onPress={onFinish} />
        ) : (
          <Button title="Delete workout" variant="danger" onPress={onDelete} />
        )}
      </ScrollView>

      {restEndsAt !== null && (
        <View style={styles.restOverlay}>
          <RestTimer endsAt={restEndsAt} onDone={stopRest} />
        </View>
      )}
    </View>
  );
}

/** One figure in the summary bar at the top of the screen. */
function Stat({ label, value }: { label: string; value: string }) {
  const theme = useTheme();
  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, { color: theme.text }]}>{value}</Text>
      <Text style={{ color: theme.textSecondary, fontSize: 12 }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  message: { textAlign: 'center', marginTop: spacing.xl },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  stat: { alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '600' },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: 96 },
  exercise: { gap: spacing.xs },
  exerciseName: { fontSize: 17, fontWeight: '600', marginBottom: spacing.xs },
  restOverlay: { position: 'absolute', left: spacing.lg, right: spacing.lg, bottom: spacing.lg },
});
