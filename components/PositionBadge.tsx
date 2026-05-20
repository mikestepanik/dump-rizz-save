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
  const padV = size === 'sm' ? 1 : 2;
  const fontSize = size === 'sm' ? typography.size.xs : typography.size.md;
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
    borderRadius: radius.xs,
    alignSelf: 'flex-start',
  },
  text: {
    color: colors.textInverse,
    fontFamily: typography.family.heavy,
    letterSpacing: 0.5,
  },
});
