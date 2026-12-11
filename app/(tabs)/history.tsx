import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text } from 'react-native';

import { WorkoutSummaryRow } from '@/components/WorkoutSummaryRow';
import { listWorkoutSummaries } from '@/db/workouts';
import { useDbQuery } from '@/hooks/useDbQuery';
import { spacing, useTheme } from '@/theme';

/** History tab: every finished workout, newest first. Tap one to see or edit its sets. */
export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();
  const { data: workouts = [] } = useDbQuery((db) => listWorkoutSummaries(db));

  return (
    <FlatList
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.content}
      data={workouts}
      keyExtractor={(workout) => workout.id}
      renderItem={({ item }) => (
        <WorkoutSummaryRow workout={item} onPress={() => router.push(`/workout/${item.id}`)} />
      )}
      ListEmptyComponent={
        <Text style={[styles.empty, { color: theme.textSecondary }]}>No finished workouts yet.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.md },
  empty: { textAlign: 'center', marginTop: spacing.xl },
});
