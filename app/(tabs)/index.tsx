import { useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { WorkoutSummaryRow } from '@/components/WorkoutSummaryRow';
import { getActiveWorkout, listWorkoutSummaries, startWorkout } from '@/db/workouts';
import { useDbQuery } from '@/hooks/useDbQuery';
import { formatTime } from '@/lib/format';
import { spacing, useTheme } from '@/theme';

/** Home tab: start a new workout or resume the one in progress, plus the latest sessions. */
export default function WorkoutHomeScreen() {
  const db = useSQLiteContext();
  const router = useRouter();
  const theme = useTheme();

  const { data } = useDbQuery(async (database) => ({
    active: await getActiveWorkout(database),
    recent: await listWorkoutSummaries(database, 3),
  }));

  const openWorkout = (id: string) => router.push(`/workout/${id}`);

  const onStart = async () => {
    openWorkout(await startWorkout(db));
  };

  if (!data) return null; // first load takes a few milliseconds
  const { active, recent } = data;

  return (
    <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={styles.content}>
      {active ? (
        <View style={[styles.card, { backgroundColor: theme.surface }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Workout in progress</Text>
          <Text style={{ color: theme.textSecondary }}>
            Started at {formatTime(active.startedAt)}
          </Text>
          <Button title="Resume workout" onPress={() => openWorkout(active.id)} />
        </View>
      ) : (
        <Button title="Start empty workout" onPress={onStart} />
      )}

      <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent workouts</Text>
      {recent.length === 0 ? (
        <Text style={{ color: theme.textSecondary }}>Your finished workouts will appear here.</Text>
      ) : (
        recent.map((workout) => (
          <WorkoutSummaryRow key={workout.id} workout={workout} onPress={() => openWorkout(workout.id)} />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.md },
  card: { padding: spacing.lg, borderRadius: 12, gap: spacing.sm },
  cardTitle: { fontSize: 18, fontWeight: '600' },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: spacing.lg },
});
