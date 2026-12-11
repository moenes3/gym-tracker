import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useNow } from '@/hooks/useNow';
import { formatClock } from '@/lib/format';
import { spacing, useTheme } from '@/theme';

interface Props {
  /** Time (ms since epoch) when the rest period ends. */
  endsAt: number;
  /** Called when the countdown reaches zero or the user taps Skip. Should be stable (useCallback). */
  onDone: () => void;
}

/** Countdown banner shown after a set is ticked. */
export function RestTimer({ endsAt, onDone }: Props) {
  const theme = useTheme();
  const now = useNow();
  const remaining = Math.max(0, Math.ceil((endsAt - now) / 1000));

  useEffect(() => {
    if (remaining === 0) onDone();
  }, [remaining, onDone]);

  return (
    <View style={[styles.banner, { backgroundColor: theme.accent }]}>
      <Text style={[styles.text, { color: theme.onAccent }]}>Rest {formatClock(remaining)}</Text>
      <Pressable onPress={onDone} hitSlop={8} accessibilityRole="button">
        <Text style={[styles.text, { color: theme.onAccent }]}>Skip</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 12,
  },
  text: { fontSize: 16, fontWeight: '600' },
});
