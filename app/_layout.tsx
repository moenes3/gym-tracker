import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';

import { initDatabase } from '@/db/init';

/**
 * Root of the app. SQLiteProvider opens the local database and runs `initDatabase`
 * (migrations + starter exercises) before any screen renders, so every screen can
 * use the database through useSQLiteContext().
 */
export default function RootLayout() {
  const scheme = useColorScheme();

  return (
    <SQLiteProvider databaseName="gym.db" onInit={initDatabase}>
      <ThemeProvider value={scheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="workout/[id]" options={{ title: 'Workout' }} />
          <Stack.Screen name="exercise-picker" options={{ title: 'Add exercise', presentation: 'modal' }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </SQLiteProvider>
  );
}
