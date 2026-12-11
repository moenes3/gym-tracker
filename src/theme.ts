import { useColorScheme } from 'react-native';

// Colours for light and dark mode. Components read them through useTheme()
// so every screen switches automatically with the phone's setting.
const light = {
  background: '#FFFFFF',
  surface: '#F4F5F7',
  text: '#111418',
  textSecondary: '#5F6B7A',
  border: '#E2E5EA',
  accent: '#2563EB',
  onAccent: '#FFFFFF',
  success: '#16A34A',
  danger: '#DC2626',
};

const dark: Theme = {
  background: '#0E1116',
  surface: '#181C23',
  text: '#F2F4F7',
  textSecondary: '#98A2B3',
  border: '#2A303A',
  accent: '#3B82F6',
  onAccent: '#FFFFFF',
  success: '#22C55E',
  danger: '#EF4444',
};

export type Theme = typeof light;

export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}

/** Spacing scale in pixels, so gaps stay consistent across screens. */
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const;
