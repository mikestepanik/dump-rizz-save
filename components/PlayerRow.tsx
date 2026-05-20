import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography, shadow } from '@/constants/theme';
import { PositionBadge } from './PositionBadge';
import { TrendArrow } from './TrendArrow';
import type { Player } from '@/data/players';
import type { Pick } from '@/data/picks';

export type Asset =
  | { kind: 'player'; data: Player }
  | { kind: 'pick'; data: Pick };

type Props = {
  asset: Asset;
  rank?: number;
  onRemove?: () => void;
  onPress?: () => void;
  compact?: boolean;
};

export function PlayerRow({ asset, rank, onRemove, onPress, compact }: Props) {
  const isPlayer = asset.kind === 'player';
  const value = asset.data.value;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
      {rank !== undefined && (
        <View style={styles.rankCol}>
          <Text style={styles.rankText}>{rank}</Text>
        </View>
      )}

      <View style={styles.badgeCol}>
        {isPlayer ? (
          <PositionBadge position={asset.data.position} size={compact ? 'sm' : 'md'} />
        ) : (
          <PositionBadge position="PICK" size={compact ? 'sm' : 'md'} />
        )}
      </View>

      <View style={styles.mainCol}>
        <Text numberOfLines={1} style={styles.name}>
          {isPlayer ? asset.data.name : asset.data.label}
        </Text>
        {isPlayer && (
          <Text style={styles.meta} numberOfLines={1}>
            {asset.data.team} · Age {asset.data.age}
          </Text>
        )}
        {!isPlayer && <Text style={styles.meta}>Draft Pick</Text>}
      </View>

      <View style={styles.valueCol}>
        <Text style={styles.value}>{value.toLocaleString()}</Text>
        {isPlayer && <TrendArrow trend={asset.data.trend} size={typography.size.md} />}
      </View>

      {onRemove && (
        <Pressable
          onPress={onRemove}
          hitSlop={10}
          style={({ pressed }) => [styles.removeBtn, pressed && { opacity: 0.6 }]}
          accessibilityLabel="Remove from trade"
        >
          <Ionicons name="close-circle" size={20} color={colors.danger} />
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  rowPressed: {
    backgroundColor: colors.surfaceElevated,
  },
  rankCol: {
    width: 28,
    alignItems: 'center',
  },
  rankText: {
    color: colors.textTertiary,
    fontSize: typography.size.lg,
    fontFamily: typography.family.bold,
  },
  badgeCol: {
    marginRight: spacing.lg,
  },
  mainCol: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    color: colors.textPrimary,
    fontSize: typography.size.xl,
    fontFamily: typography.family.semibold,
  },
  meta: {
    color: colors.textTertiary,
    fontSize: typography.size.sm,
    fontFamily: typography.family.regular,
    marginTop: 1,
    letterSpacing: 0.2,
  },
  valueCol: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: spacing.md,
    marginLeft: spacing.base,
  },
  value: {
    color: colors.accent,
    fontSize: typography.size.xl,
    fontFamily: typography.family.bold,
  },
  removeBtn: {
    marginLeft: spacing.base,
  },
});
