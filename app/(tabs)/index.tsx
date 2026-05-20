import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { colors, radius, spacing, typography, shadow } from '@/constants/theme';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Toggle } from '@/components/Toggle';
import { SearchInput } from '@/components/SearchInput';
import { PlayerRow, type Asset } from '@/components/PlayerRow';
import { ValueBar } from '@/components/ValueBar';
import { players, playerById, type Player } from '@/data/players';
import { picks, pickById, type Pick } from '@/data/picks';

type AssetRef = { kind: 'player' | 'pick'; id: string };
type Team = 'A' | 'B';

const adjustValue = (a: Asset, superflex: boolean, tePremium: boolean): number => {
  if (a.kind === 'pick') return a.data.value;
  const p = a.data;
  let v = p.value;
  if (superflex && p.position === 'QB') v = Math.round(v * 1.35);
  if (tePremium && p.position === 'TE') v = Math.round(v * 1.2);
  return v;
};

const refToAsset = (ref: AssetRef): Asset | null => {
  if (ref.kind === 'player') {
    const data = playerById(ref.id);
    return data ? { kind: 'player', data } : null;
  }
  const data = pickById(ref.id);
  return data ? { kind: 'pick', data } : null;
};

const allAssets: Asset[] = [
  ...players.map<Asset>((data) => ({ kind: 'player', data })),
  ...picks.map<Asset>((data) => ({ kind: 'pick', data })),
];

export default function TradeCalculatorScreen() {
  const [superflex, setSuperflex] = useState(true);
  const [tePremium, setTePremium] = useState(false);

  const [teamA, setTeamA] = useState<AssetRef[]>([]);
  const [teamB, setTeamB] = useState<AssetRef[]>([]);

  const [searchA, setSearchA] = useState('');
  const [searchB, setSearchB] = useState('');

  const buildAssets = (refs: AssetRef[]): Asset[] =>
    refs.map(refToAsset).filter((a): a is Asset => a !== null);

  const assetsA = useMemo(() => buildAssets(teamA), [teamA]);
  const assetsB = useMemo(() => buildAssets(teamB), [teamB]);

  const totalA = useMemo(
    () => assetsA.reduce((sum, a) => sum + adjustValue(a, superflex, tePremium), 0),
    [assetsA, superflex, tePremium]
  );
  const totalB = useMemo(
    () => assetsB.reduce((sum, a) => sum + adjustValue(a, superflex, tePremium), 0),
    [assetsB, superflex, tePremium]
  );

  const assetMatchesQuery = (a: Asset, q: string): boolean => {
    const needle = q.trim().toLowerCase();
    if (!needle) return false;
    if (a.kind === 'player') {
      return (
        a.data.name.toLowerCase().includes(needle) ||
        a.data.team.toLowerCase().includes(needle) ||
        a.data.position.toLowerCase().includes(needle)
      );
    }
    return a.data.label.toLowerCase().includes(needle);
  };

  const usedIds = useMemo(
    () => new Set([...teamA, ...teamB].map((r) => `${r.kind}:${r.id}`)),
    [teamA, teamB]
  );

  const filterSuggestions = (q: string): Asset[] =>
    allAssets
      .filter((a) => assetMatchesQuery(a, q))
      .filter((a) => {
        const key = `${a.kind}:${a.kind === 'player' ? a.data.id : a.data.id}`;
        return !usedIds.has(key);
      })
      .slice(0, 6);

  const addToTeam = (team: Team, asset: Asset) => {
    const ref: AssetRef = {
      kind: asset.kind,
      id: asset.kind === 'player' ? asset.data.id : asset.data.id,
    };
    if (team === 'A') {
      setTeamA((prev) => [...prev, ref]);
      setSearchA('');
    } else {
      setTeamB((prev) => [...prev, ref]);
      setSearchB('');
    }
  };

  const removeFromTeam = (team: Team, idx: number) => {
    if (team === 'A') setTeamA((prev) => prev.filter((_, i) => i !== idx));
    else setTeamB((prev) => prev.filter((_, i) => i !== idx));
  };

  const clearAll = () => {
    setTeamA([]);
    setTeamB([]);
    setSearchA('');
    setSearchB('');
  };

  const copyTradeUrl = async () => {
    const encode = (refs: AssetRef[]) =>
      refs.map((r) => `${r.kind === 'player' ? 'p' : 'k'}:${r.id}`).join(',');
    const url = `ktcdynasty://trade?a=${encodeURIComponent(encode(teamA))}&b=${encodeURIComponent(
      encode(teamB)
    )}&sf=${superflex ? 1 : 0}&tep=${tePremium ? 1 : 0}`;
    await Clipboard.setStringAsync(url);
    Alert.alert('Copied', 'Trade URL copied to clipboard.');
  };

  const avgAge = (assets: Asset[]): number => {
    const ps = assets.filter((a): a is Extract<Asset, { kind: 'player' }> => a.kind === 'player');
    if (ps.length === 0) return 0;
    return Math.round((ps.reduce((s, a) => s + a.data.age, 0) / ps.length) * 10) / 10;
  };

  const avgRank = (assets: Asset[]): number => {
    const ps = assets.filter((a): a is Extract<Asset, { kind: 'player' }> => a.kind === 'player');
    if (ps.length === 0) return 0;
    const ranked = [...players].sort((x, y) => y.value - x.value);
    const rankOf = (p: Player): number => ranked.findIndex((r) => r.id === p.id) + 1;
    return Math.round(ps.reduce((s, a) => s + rankOf(a.data), 0) / ps.length);
  };

  const suggestionsA = filterSuggestions(searchA);
  const suggestionsB = filterSuggestions(searchB);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="Trade Calculator"
        subtitle="Build a deal · KTC values"
        right={
          <View style={styles.togglesRow}>
            <Toggle label="SF" value={superflex} onChange={setSuperflex} />
            <Toggle label="TE+" value={tePremium} onChange={setTePremium} />
          </View>
        }
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <TeamPanel
          label="Team 1"
          assets={assetsA}
          total={totalA}
          superflex={superflex}
          tePremium={tePremium}
          search={searchA}
          onSearch={setSearchA}
          suggestions={suggestionsA}
          onAdd={(a) => addToTeam('A', a)}
          onRemove={(i) => removeFromTeam('A', i)}
        />

        <View style={styles.versus}>
          <View style={styles.versusLine} />
          <Text style={styles.versusText}>VS</Text>
          <View style={styles.versusLine} />
        </View>

        <TeamPanel
          label="Team 2"
          assets={assetsB}
          total={totalB}
          superflex={superflex}
          tePremium={tePremium}
          search={searchB}
          onSearch={setSearchB}
          suggestions={suggestionsB}
          onAdd={(a) => addToTeam('B', a)}
          onRemove={(i) => removeFromTeam('B', i)}
        />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Value Comparison</Text>
          <ValueBar
            leftValue={totalA}
            rightValue={totalB}
            leftLabel="Team 1"
            rightLabel="Team 2"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Facts</Text>
          <View style={styles.factsTable}>
            <FactsHeader />
            <FactsRow
              label="Total Value"
              left={totalA.toLocaleString()}
              right={totalB.toLocaleString()}
            />
            <FactsRow label="Avg Age" left={avgAge(assetsA).toString()} right={avgAge(assetsB).toString()} />
            <FactsRow
              label="Avg Rank"
              left={avgRank(assetsA) ? `#${avgRank(assetsA)}` : '—'}
              right={avgRank(assetsB) ? `#${avgRank(assetsB)}` : '—'}
            />
            <FactsRow
              label="Assets"
              left={assetsA.length.toString()}
              right={assetsB.length.toString()}
            />
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable
            onPress={clearAll}
            style={({ pressed }) => [styles.btn, styles.btnGhost, pressed && styles.btnPressed]}
          >
            <Ionicons name="trash-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.btnGhostText}>Clear</Text>
          </Pressable>
          <Pressable
            onPress={copyTradeUrl}
            disabled={assetsA.length === 0 && assetsB.length === 0}
            style={({ pressed }) => [
              styles.btn,
              styles.btnPrimary,
              (assetsA.length === 0 && assetsB.length === 0) && styles.btnDisabled,
              pressed && styles.btnPressed,
            ]}
          >
            <Ionicons name="link-outline" size={14} color={colors.textOnAccent} />
            <Text style={styles.btnPrimaryText}>Copy Trade URL</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function TeamPanel({
  label,
  assets,
  total,
  superflex,
  tePremium,
  search,
  onSearch,
  suggestions,
  onAdd,
  onRemove,
}: {
  label: string;
  assets: Asset[];
  total: number;
  superflex: boolean;
  tePremium: boolean;
  search: string;
  onSearch: (q: string) => void;
  suggestions: Asset[];
  onAdd: (a: Asset) => void;
  onRemove: (idx: number) => void;
}) {
  return (
    <View style={styles.panel}>
      <View style={styles.panelHeader}>
        <Text style={styles.panelLabel}>{label}</Text>
        <Text style={styles.panelTotal}>{total.toLocaleString()}</Text>
      </View>

      <SearchInput
        value={search}
        onChangeText={onSearch}
        onClear={() => onSearch('')}
        placeholder="Add player or pick…"
      />

      {suggestions.length > 0 && (
        <View style={styles.suggestions}>
          {suggestions.map((a) => {
            const key = a.kind === 'player' ? a.data.id : a.data.id;
            const label = a.kind === 'player' ? a.data.name : a.data.label;
            const meta =
              a.kind === 'player'
                ? `${a.data.position} · ${a.data.team} · Age ${a.data.age}`
                : 'Draft Pick';
            const v = adjustValue(a, superflex, tePremium);
            return (
              <Pressable
                key={key}
                onPress={() => onAdd(a)}
                style={({ pressed }) => [styles.suggestion, pressed && styles.suggestionPressed]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.suggestionName} numberOfLines={1}>
                    {label}
                  </Text>
                  <Text style={styles.suggestionMeta}>{meta}</Text>
                </View>
                <Text style={styles.suggestionValue}>{v.toLocaleString()}</Text>
              </Pressable>
            );
          })}
        </View>
      )}

      <View style={{ marginTop: spacing.lg }}>
        {assets.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="person-add-outline" size={18} color={colors.textMuted} />
            <Text style={styles.emptyText}>Add players or picks to {label}</Text>
          </View>
        ) : (
          assets.map((a, i) => {
            const adj = adjustValue(a, superflex, tePremium);
            const display: Asset =
              a.kind === 'player' ? { kind: 'player', data: { ...a.data, value: adj } } : { kind: 'pick', data: { ...a.data, value: adj } };
            return (
              <PlayerRow
                key={`${a.kind}-${a.kind === 'player' ? a.data.id : a.data.id}-${i}`}
                asset={display}
                onRemove={() => onRemove(i)}
              />
            );
          })
        )}
      </View>
    </View>
  );
}

function FactsHeader() {
  return (
    <View style={styles.factsRow}>
      <Text style={[styles.factsLabel, styles.factsHeader]}>Metric</Text>
      <Text style={[styles.factsCell, styles.factsHeader]}>Team 1</Text>
      <Text style={[styles.factsCell, styles.factsHeader]}>Team 2</Text>
    </View>
  );
}

function FactsRow({ label, left, right }: { label: string; left: string; right: string }) {
  return (
    <View style={styles.factsRow}>
      <Text style={styles.factsLabel}>{label}</Text>
      <Text style={styles.factsCell}>{left || '—'}</Text>
      <Text style={styles.factsCell}>{right || '—'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  togglesRow: {
    flexDirection: 'row',
    gap: spacing.xl,
    alignItems: 'center',
  },
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing['4xl'],
    gap: spacing.lg,
  },
  panel: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    ...shadow.card,
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  panelLabel: {
    color: colors.textPrimary,
    fontSize: typography.size.base,
    fontFamily: typography.family.heavy,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  panelTotal: {
    color: colors.accent,
    fontSize: typography.size.h3,
    fontFamily: typography.family.heavy,
  },
  suggestions: {
    marginTop: spacing.base,
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  suggestion: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  suggestionPressed: {
    backgroundColor: colors.surfaceMuted,
  },
  suggestionName: {
    color: colors.textPrimary,
    fontSize: typography.size.xl,
    fontFamily: typography.family.semibold,
  },
  suggestionMeta: {
    color: colors.textTertiary,
    fontSize: typography.size.sm,
    fontFamily: typography.family.regular,
    marginTop: 1,
    letterSpacing: 0.2,
  },
  suggestionValue: {
    color: colors.accent,
    fontSize: typography.size.xl,
    fontFamily: typography.family.bold,
  },
  emptyState: {
    flexDirection: 'row',
    gap: spacing.base,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['3xl'],
    borderRadius: radius.sm,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: typography.size.lg,
    fontFamily: typography.family.regular,
  },
  versus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  versusLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  versusText: {
    color: colors.accent,
    fontFamily: typography.family.heavy,
    fontSize: typography.size.md,
    letterSpacing: 1.2,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.lg,
    ...shadow.card,
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: typography.size.base,
    fontFamily: typography.family.heavy,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  factsTable: {
    borderRadius: radius.sm,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  factsRow: {
    flexDirection: 'row',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  factsLabel: {
    flex: 1.4,
    color: colors.textTertiary,
    fontSize: typography.size.lg,
    fontFamily: typography.family.regular,
  },
  factsCell: {
    flex: 1,
    textAlign: 'right',
    color: colors.textPrimary,
    fontSize: typography.size.lg,
    fontFamily: typography.family.bold,
  },
  factsHeader: {
    color: colors.textMuted,
    fontFamily: typography.family.heavy,
    textTransform: 'uppercase',
    fontSize: typography.size.xs,
    letterSpacing: 0.8,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.lg,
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
  btnPressed: {
    opacity: 0.7,
  },
});
