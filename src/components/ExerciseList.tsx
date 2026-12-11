import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { listExercises } from '@/db/exercises';
import { useDbQuery } from '@/hooks/useDbQuery';
import { capitalize } from '@/lib/format';
import { spacing, useTheme } from '@/theme';
import { MUSCLE_GROUPS, type Exercise, type MuscleGroup } from '@/types';

interface Props {
  /** Called when an exercise is tapped. Leave out for a read-only list. */
  onSelect?: (exercise: Exercise) => void;
}

/** Searchable exercise library with muscle-group filter chips. */
export function ExerciseList({ onSelect }: Props) {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [muscle, setMuscle] = useState<MuscleGroup | undefined>(undefined);
  const { data: exercises = [] } = useDbQuery((db) => listExercises(db, { search, muscle }), [search, muscle]);

  return (
    <View style={styles.container}>
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search exercises"
        placeholderTextColor={theme.textSecondary}
        autoCorrect={false}
        clearButtonMode="while-editing"
        style={[styles.search, { color: theme.text, backgroundColor: theme.surface }]}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipBar} contentContainerStyle={styles.chips}>
        {MUSCLE_GROUPS.map((group) => {
          const active = group === muscle;
          return (
            <Pressable
              key={group}
              // Tapping the active chip again clears the filter.
              onPress={() => setMuscle(active ? undefined : group)}
              style={[
                styles.chip,
                { borderColor: active ? theme.accent : theme.border, backgroundColor: active ? theme.accent : 'transparent' },
              ]}
            >
              <Text style={{ color: active ? theme.onAccent : theme.text }}>{capitalize(group)}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <FlatList
        data={exercises}
        keyExtractor={(exercise) => exercise.id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <Pressable
            onPress={onSelect ? () => onSelect(item) : undefined}
            style={[styles.row, { borderBottomColor: theme.border }]}
          >
            <Text style={[styles.name, { color: theme.text }]}>{item.name}</Text>
            <Text style={{ color: theme.textSecondary }}>
              {capitalize(item.primaryMuscle)} · {capitalize(item.equipment)}
            </Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: theme.textSecondary }]}>No exercises match your search.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  search: {
    margin: spacing.lg,
    marginBottom: spacing.sm,
    padding: spacing.md,
    borderRadius: 10,
    fontSize: 16,
  },
  chipBar: { flexGrow: 0 },
  chips: { paddingHorizontal: spacing.lg, paddingBottom: spacing.sm, gap: spacing.sm },
  chip: {
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
    borderRadius: 16,
    borderWidth: 1,
  },
  row: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 2,
  },
  name: { fontSize: 16, fontWeight: '500' },
  empty: { textAlign: 'center', marginTop: spacing.xl },
});
