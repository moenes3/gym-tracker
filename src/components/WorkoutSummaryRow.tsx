import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatDate, formatDuration, formatVolume, secondsBetween } from '@/lib/format';
import { spacing, useTheme } from '@/theme';
import type { WorkoutSummary } from '@/types';

interface Props {
  workout: WorkoutSummary;
  onPress: () => void;
}

/** One finished workout in a list: date, length, exercises, sets and volume. */
export function WorkoutSummaryRow({ workout, onPress }: Props) {
  const theme = useTheme();
  const duration = formatDuration(secondsBetween(workout.startedAt, workout.endedAt));

  return (
    <Pressable onPress={onPress} style={[styles.row, { backgroundColor: theme.surface }]}>
      <View style={styles.header}>
        <Text style={[styles.date, { color: theme.text }]}>{formatDate(workout.startedAt)}</Text>
        <Text style={{ color: theme.textSecondary }}>{duration}</Text>
      </View>
      <Text style={{ color: theme.textSecondary }}>
        {workout.exerciseCount} exercises · {workout.setCount} sets · {formatVolume(workout.volumeKg)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    padding: spacing.lg,
    borderRadius: 12,
    gap: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  date: {
    fontSize: 16,
    fontWeight: '600',
  },
});
