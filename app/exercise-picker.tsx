import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { View } from 'react-native';

import { ExerciseList } from '@/components/ExerciseList';
import { addSet, getPreviousSets } from '@/db/sets';
import { useTheme } from '@/theme';
import type { Exercise } from '@/types';

/**
 * Modal opened from a workout: picking an exercise adds its first set,
 * pre-filled with the first set from last time, then returns to the workout.
 */
export default function ExercisePickerScreen() {
  const { workoutId } = useLocalSearchParams<{ workoutId: string }>();
  const db = useSQLiteContext();
  const router = useRouter();
  const theme = useTheme();

  const onSelect = async (exercise: Exercise) => {
    const [lastTimeFirstSet] = await getPreviousSets(db, exercise.id, workoutId);
    await addSet(db, {
      workoutId,
      exerciseId: exercise.id,
      reps: lastTimeFirstSet?.reps ?? 0,
      weightKg: lastTimeFirstSet?.weightKg ?? 0,
    });
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ExerciseList onSelect={onSelect} />
    </View>
  );
}
