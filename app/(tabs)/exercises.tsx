import { View } from 'react-native';

import { ExerciseList } from '@/components/ExerciseList';
import { useTheme } from '@/theme';

/** Exercises tab: browse and search the library. */
export default function ExercisesScreen() {
  const theme = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ExerciseList />
    </View>
  );
}
