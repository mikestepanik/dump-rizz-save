import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography, positionColor } from '@/constants/theme';

type Props = {
  position: string;
  size?: 'sm' | 'md';
};

export function PositionBadge({ position, size = 'md' }: Props) {
  const bg = positionColor(position);
  const padH = size === 'sm' ? spacing.s : spacing.md;
  const padV = size === 'sm' ? 2 : spacing.xs;
  const fontSize = size === 'sm' ? typography.size.xs : typography.size.sm;
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: bg, paddingHorizontal: padH, paddingVertical: padV },
      ]}
    >
      <Text style={[styles.text, { fontSize }]}>{position}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
  },
  text: {
    color: '#ffffff',
    fontWeight: typography.weight.bold,
    letterSpacing: 0.4,
  },
});
