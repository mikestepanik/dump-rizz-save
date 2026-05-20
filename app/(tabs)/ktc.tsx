import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography, shadow } from '@/constants/theme';
import { ScreenHeader } from '@/components/ScreenHeader';
import { PositionBadge } from '@/components/PositionBadge';
import { TrendArrow } from '@/components/TrendArrow';
import { playerById, type Player } from '@/data/players';
import { ktcRounds } from '@/data/ktcRounds';

type Action = 'KEEP' | 'TRADE' | 'CUT';
const ACTIONS: Action[] = ['KEEP', 'TRADE', 'CUT'];

const actionColor = (a: Action): string => {
  switch (a) {
    case 'KEEP':
      return colors.success;
    case 'TRADE':
      return colors.warning;
    case 'CUT':
      return colors.danger;
  }
};

export default function KeepTradeCutScreen() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selections, setSelections] = useState<Record<string, Action>>({});
  const [submitted, setSubmitted] = useState<number>(0);
  const [skipped, setSkipped] = useState<number>(0);

  const roundPlayers: Player[] = useMemo(() => {
    const ids = ktcRounds[roundIdx % ktcRounds.length];
    return ids.map(playerById).filter((p): p is Player => !!p);
  }, [roundIdx]);

  const selectAction = (playerId: string, action: Action) => {
    setSelections((prev) => {
      const next: Record<string, Action> = {};
      for (const p of roundPlayers) {
        if (p.id === playerId) {
          next[p.id] = action;
          continue;
        }
        const existing = prev[p.id];
        if (existing && existing !== action) {
          next[p.id] = existing;
        }
      }
      return next;
    });
  };

  const allSelected = roundPlayers.every((p) => !!selections[p.id]);
  const distinctActions = new Set(
    roundPlayers.map((p) => selections[p.id]).filter((a): a is Action => !!a)
  );
  const validSubmit = allSelected && distinctActions.size === roundPlayers.length;

  const advance = () => {
    setSelections({});
    setRoundIdx((i) => (i + 1) % ktcRounds.length);
  };

  const handleSubmit = () => {
    if (!validSubmit) return;
    setSubmitted((n) => n + 1);
    advance();
  };

  const handleSkip = () => {
    setSkipped((n) => n + 1);
    advance();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="Keep / Trade / Cut"
        subtitle={`Round ${(roundIdx % ktcRounds.length) + 1} of ${ktcRounds.length}`}
        right={
          <View style={styles.statsRow}>
            <View style={styles.statChip}>
              <Ionicons name="checkmark-circle" size={12} color={colors.success} />
              <Text style={styles.statText}>{submitted}</Text>
            </View>
            <View style={styles.statChip}>
              <Ionicons name="play-skip-forward-outline" size={12} color={colors.textTertiary} />
              <Text style={styles.statText}>{skipped}</Text>
            </View>
          </View>
        }
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.instructions}>
          Assign each action to exactly one player. KEEP, TRADE, and CUT are mutually exclusive.
        </Text>

        {roundPlayers.map((p) => {
          const sel = selections[p.id];
          return (
            <View key={p.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <PositionBadge position={p.position} />
                <View style={{ flex: 1, marginLeft: spacing.lg, minWidth: 0 }}>
                  <Text style={styles.playerName} numberOfLines={1}>
                    {p.name}
                  </Text>
                  <Text style={styles.playerMeta}>
                    {p.team} · Age {p.age}
                  </Text>
                </View>
                <View style={styles.valueCol}>
                  <Text style={styles.value}>{p.value.toLocaleString()}</Text>
                  <TrendArrow trend={p.trend} size={typography.size.md} />
                </View>
              </View>

              <View style={styles.actionRow}>
                {ACTIONS.map((a) => {
                  const active = sel === a;
                  const c = actionColor(a);
                  return (
                    <Pressable
                      key={a}
                      onPress={() => selectAction(p.id, a)}
                      style={({ pressed }) => [
                        styles.actionBtn,
                        active && { backgroundColor: c, borderColor: c },
                        pressed && { opacity: 0.7 },
                      ]}
                    >
                      <Text
                        style={[
                          styles.actionText,
                          { color: active ? colors.textInverse : c },
                        ]}
                      >
                        {a}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          );
        })}

        <View style={styles.bottomActions}>
          <Pressable
            onPress={handleSkip}
            style={({ pressed }) => [styles.btn, styles.btnGhost, pressed && { opacity: 0.7 }]}
          >
            <Ionicons name="play-skip-forward-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.btnGhostText}>Skip</Text>
          </Pressable>
          <Pressable
            onPress={handleSubmit}
            disabled={!validSubmit}
            style={({ pressed }) => [
              styles.btn,
              styles.btnPrimary,
              !validSubmit && styles.btnDisabled,
              pressed && { opacity: 0.7 },
            ]}
          >
            <Ionicons name="checkmark" size={14} color={colors.textOnAccent} />
            <Text style={styles.btnPrimaryText}>Submit</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.base,
  },
  statChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.s,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.s,
  },
  statText: {
    color: colors.textPrimary,
    fontSize: typography.size.md,
    fontFamily: typography.family.bold,
  },
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing['4xl'],
    gap: spacing.lg,
  },
  instructions: {
    color: colors.textTertiary,
    fontSize: typography.size.lg,
    fontFamily: typography.family.regular,
    lineHeight: typography.lineHeight.base,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.lg,
    gap: spacing.lg,
    ...shadow.card,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playerName: {
    color: colors.textPrimary,
    fontSize: typography.size.base,
    fontFamily: typography.family.bold,
  },
  playerMeta: {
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
  },
  value: {
    color: colors.accent,
    fontSize: typography.size.base,
    fontFamily: typography.family.bold,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.base,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: spacing.lg,
    borderRadius: radius.sm,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
  },
  actionText: {
    fontSize: typography.size.md,
    fontFamily: typography.family.heavy,
    letterSpacing: 1,
  },
  bottomActions: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.base,
  },
  btn: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.base,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
    borderRadius: radius.sm,
  },
  btnGhost: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  btnGhostText: {
    color: colors.textSecondary,
    fontSize: typography.size.xl,
    fontFamily: typography.family.semibold,
  },
  btnPrimary: {
    backgroundColor: colors.accent,
  },
  btnPrimaryText: {
    color: colors.textOnAccent,
    fontSize: typography.size.xl,
    fontFamily: typography.family.bold,
  },
  btnDisabled: {
    opacity: 0.4,
  },
});
