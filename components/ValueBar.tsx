import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '@/constants/theme';

type Props = {
  leftValue: number;
  rightValue: number;
  leftLabel?: string;
  rightLabel?: string;
};

export function ValueBar({ leftValue, rightValue, leftLabel = 'Team 1', rightLabel = 'Team 2' }: Props) {
  const total = leftValue + rightValue;
  const leftPct = total === 0 ? 50 : Math.round((leftValue / total) * 100);
  const rightPct = 100 - leftPct;

  const diff = leftValue - rightValue;
  let verdict = 'Even Trade';
  let verdictColor = colors.textTertiary;
  if (diff > 0) {
    verdict = `${leftLabel} wins by ${diff.toLocaleString()}`;
    verdictColor = colors.success;
  } else if (diff < 0) {
    verdict = `${rightLabel} wins by ${Math.abs(diff).toLocaleString()}`;
    verdictColor = colors.warning;
  }

  return (
    <View style={styles.wrap}>
      <View style={styles.labelRow}>
        <Text style={styles.pct}>{leftPct}%</Text>
        <Text style={[styles.verdict, { color: verdictColor }]} numberOfLines={1}>
          {verdict}
        </Text>
        <Text style={styles.pct}>{rightPct}%</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fillLeft, { flex: leftPct }]} />
        <View style={[styles.fillRight, { flex: rightPct }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.base,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pct: {
    color: colors.textSecondary,
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    minWidth: 44,
  },
  verdict: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
  },
  track: {
    flexDirection: 'row',
    height: 10,
    borderRadius: radius.pill,
    overflow: 'hidden',
    backgroundColor: colors.surfaceMuted,
  },
  fillLeft: {
    backgroundColor: colors.textPrimary,
  },
  fillRight: {
    backgroundColor: colors.textInverse,
  },
});
