import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors, typography } from '@/constants/theme';

type Props = {
  trend: 'up' | 'down' | 'flat';
  size?: number;
};

export function TrendArrow({ trend, size = typography.size.base }: Props) {
  const symbol = trend === 'up' ? '▲' : trend === 'down' ? '▼' : '▬';
  const color =
    trend === 'up' ? colors.trendUp : trend === 'down' ? colors.trendDown : colors.trendFlat;
  return <Text style={[styles.text, { color, fontSize: size }]}>{symbol}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontWeight: typography.weight.bold,
  },
});
