import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SearchInput } from '@/components/SearchInput';
import { PlayerRow, type Asset } from '@/components/PlayerRow';
import { players } from '@/data/players';
import { picks } from '@/data/picks';

type Filter = 'ALL' | 'QB' | 'RB' | 'WR' | 'TE' | 'PICKS';
const FILTERS: Filter[] = ['ALL', 'QB', 'RB', 'WR', 'TE', 'PICKS'];

export default function RankingsScreen() {
  const [filter, setFilter] = useState<Filter>('ALL');
  const [query, setQuery] = useState('');

  const data: Asset[] = useMemo(() => {
    let list: Asset[];
    if (filter === 'PICKS') {
      list = picks.map<Asset>((data) => ({ kind: 'pick', data }));
    } else if (filter === 'ALL') {
      list = [
        ...players.map<Asset>((data) => ({ kind: 'player', data })),
        ...picks.map<Asset>((data) => ({ kind: 'pick', data })),
      ];
    } else {
      list = players
        .filter((p) => p.position === filter)
        .map<Asset>((data) => ({ kind: 'player', data }));
    }

    const sorted = [...list].sort((a, b) => b.data.value - a.data.value);

    const q = query.trim().toLowerCase();
    if (!q) return sorted;
    return sorted.filter((a) => {
      if (a.kind === 'player') {
        return (
          a.data.name.toLowerCase().includes(q) ||
          a.data.team.toLowerCase().includes(q) ||
          a.data.position.toLowerCase().includes(q)
        );
      }
      return a.data.label.toLowerCase().includes(q);
    });
  }, [filter, query]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Dynasty Rankings" subtitle={`${data.length} assets`} />

      <View style={styles.controls}>
        <SearchInput
          value={query}
          onChangeText={setQuery}
          onClear={() => setQuery('')}
          placeholder="Search by name, team, position…"
        />

        <View style={styles.filterRow}>
          {FILTERS.map((f) => {
            const active = f === filter;
            return (
              <Pressable
                key={f}
                onPress={() => setFilter(f)}
                style={({ pressed }) => [
                  styles.filterChip,
                  active && styles.filterChipActive,
                  pressed && { opacity: 0.7 },
                ]}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{f}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <FlatList
        contentContainerStyle={styles.list}
        data={data}
        keyExtractor={(item) => `${item.kind}-${item.data.id}`}
        renderItem={({ item, index }) => <PlayerRow asset={item} rank={index + 1} />}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No assets match your search.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  controls: {
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
    paddingBottom: spacing.lg,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.base,
  },
  filterChip: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  filterText: {
    color: colors.textTertiary,
    fontSize: typography.size.md,
    fontFamily: typography.family.bold,
    letterSpacing: 0.6,
  },
  filterTextActive: {
    color: colors.textOnAccent,
  },
  list: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing['4xl'],
  },
  empty: {
    paddingVertical: spacing['5xl'],
    alignItems: 'center',
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: typography.size.lg,
    fontFamily: typography.family.regular,
  },
});
