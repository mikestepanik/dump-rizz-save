# KTC Dynasty — Expo Clone

A React Native iOS app (Expo Router) that clones the core functionality of KeepTradeCut's Dynasty Football Trade Calculator.

## Run

```bash
npm install
npx expo start --ios
```

## Stack

- Expo SDK 52 + Expo Router (typed routes)
- React Native 0.76, React 18.3
- TypeScript (strict)
- `@expo/vector-icons` (Ionicons)
- `expo-clipboard` for copy-trade-URL

## Tabs

1. **Trade Calculator** (`app/(tabs)/index.tsx`) — SF/TE+ toggles, two-panel builder with autocomplete, value bar, quick facts, clear + copy URL.
2. **Dynasty Rankings** (`app/(tabs)/rankings.tsx`) — position filter chips, search, sorted player rows.
3. **Keep / Trade / Cut** (`app/(tabs)/ktc.tsx`) — 3 cards per round, mutually-exclusive KEEP/TRADE/CUT, Submit/Skip.

## Data

`data/players.ts` (30+ players across QB/RB/WR/TE) and `data/picks.ts` (2026 + 2027 rookie picks).

## Design tokens

`constants/theme.ts` — colors, spacing, radius, typography derived from `DESIGN.md`.
