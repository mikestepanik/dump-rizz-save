import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '@/constants/theme';

type Props = {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
};

export function Toggle({ label, value, onChange }: Props) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      style={({ pressed }) => [styles.wrap, pressed && { opacity: 0.7 }]}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
    >
      <Text style={[styles.label, value && styles.labelActive]}>{label}</Text>
      <View style={[styles.track, value && styles.trackOn]}>
        <View style={[styles.thumb, value && styles.thumbOn]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  label: {
    color: colors.textTertiary,
    fontSize: typography.size.md,
    fontFamily: typography.family.bold,
    letterSpacing: 0.5,
  },
  labelActive: {
    color: colors.accent,
  },
  track: {
    width: 32,
    height: 18,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceElevated,
    padding: 2,
    justifyContent: 'center',
  },
  trackOn: {
    backgroundColor: colors.accent,
  },
  thumb: {
    width: 14,
    height: 14,
    borderRadius: radius.pill,
    backgroundColor: colors.textTertiary,
  },
  thumbOn: {
    backgroundColor: colors.textInverse,
    alignSelf: 'flex-end',
  },
});
