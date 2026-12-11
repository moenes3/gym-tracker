import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { formatInputNumber, parseDecimal } from '@/lib/format';
import { spacing, useTheme } from '@/theme';
import type { PreviousSet, WorkoutSet } from '@/types';

export interface SetInput {
  reps: number;
  weightKg: number;
}

interface Props {
  /** Position shown to the user (1, 2, 3…), independent of gaps left by deleted sets. */
  position: number;
  set: WorkoutSet;
  /** The set in the same position last time, if any. */
  previous?: PreviousSet;
  onSave: (values: SetInput) => void;
  onToggleComplete: (values: SetInput) => void;
  onDelete: () => void;
}

/**
 * One row of the logging table: set number | last time | kg | reps | done | delete.
 * Typed values are kept locally and saved when the field loses focus or the set is ticked.
 */
export function SetRow({ position, set, previous, onSave, onToggleComplete, onDelete }: Props) {
  const theme = useTheme();
  const [weight, setWeight] = useState(formatInputNumber(set.weightKg));
  const [reps, setReps] = useState(formatInputNumber(set.reps));

  const currentValues = (): SetInput => ({
    weightKg: parseDecimal(weight),
    reps: Math.round(parseDecimal(reps)),
  });

  const inputStyle = [
    styles.input,
    { color: theme.text, backgroundColor: set.completed ? 'transparent' : theme.surface },
  ];

  return (
    <View style={[styles.row, set.completed && { backgroundColor: `${theme.success}1A` }]}>
      <Text style={[styles.position, { color: theme.textSecondary }]}>{position}</Text>

      <Text style={[styles.previous, { color: theme.textSecondary }]} numberOfLines={1}>
        {previous ? `${formatInputNumber(previous.weightKg) || 0} × ${previous.reps}` : '—'}
      </Text>

      <TextInput
        value={weight}
        onChangeText={setWeight}
        onBlur={() => onSave(currentValues())}
        keyboardType="decimal-pad"
        selectTextOnFocus
        placeholder={previous ? formatInputNumber(previous.weightKg) : 'kg'}
        placeholderTextColor={theme.textSecondary}
        accessibilityLabel={`Set ${position} weight in kilograms`}
        style={inputStyle}
      />

      <TextInput
        value={reps}
        onChangeText={setReps}
        onBlur={() => onSave(currentValues())}
        keyboardType="number-pad"
        selectTextOnFocus
        placeholder={previous ? String(previous.reps) : 'reps'}
        placeholderTextColor={theme.textSecondary}
        accessibilityLabel={`Set ${position} reps`}
        style={inputStyle}
      />

      <Pressable
        onPress={() => onToggleComplete(currentValues())}
        hitSlop={8}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: set.completed }}
        accessibilityLabel={`Mark set ${position} as done`}
      >
        <Ionicons
          name={set.completed ? 'checkmark-circle' : 'ellipse-outline'}
          size={28}
          color={set.completed ? theme.success : theme.textSecondary}
        />
      </Pressable>

      <Pressable onPress={onDelete} hitSlop={8} accessibilityLabel={`Delete set ${position}`}>
        <Ionicons name="close" size={20} color={theme.textSecondary} />
      </Pressable>
    </View>
  );
}

/** Column headers that line up with SetRow. */
export function SetHeader() {
  const theme = useTheme();
  const style = [styles.headerText, { color: theme.textSecondary }];
  return (
    <View style={styles.row}>
      <Text style={[styles.position, ...style]}>Set</Text>
      <Text style={[styles.previous, ...style]}>Last time</Text>
      <Text style={[styles.headerInput, ...style]}>kg</Text>
      <Text style={[styles.headerInput, ...style]}>Reps</Text>
      <View style={styles.iconSpace} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: 8,
  },
  position: { width: 28, textAlign: 'center', fontWeight: '600' },
  previous: { flex: 1 },
  input: {
    width: 64,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 16,
  },
  headerText: { fontSize: 12, fontWeight: '600' },
  headerInput: { width: 64, textAlign: 'center' },
  iconSpace: { width: 28 + spacing.sm + 20 },
});
