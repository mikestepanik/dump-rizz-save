export type Pick = {
  id: string;
  label: string;
  value: number;
};

export const picks: Pick[] = [
  // 2026 picks
  { id: 'pk-2026-1-early', label: '2026 Early 1st', value: 7200 },
  { id: 'pk-2026-1-mid', label: '2026 Mid 1st', value: 6400 },
  { id: 'pk-2026-1-late', label: '2026 Late 1st', value: 5400 },
  { id: 'pk-2026-2-early', label: '2026 Early 2nd', value: 4100 },
  { id: 'pk-2026-2-mid', label: '2026 Mid 2nd', value: 3300 },
  { id: 'pk-2026-2-late', label: '2026 Late 2nd', value: 2600 },
  { id: 'pk-2026-3-early', label: '2026 Early 3rd', value: 2100 },
  { id: 'pk-2026-3-mid', label: '2026 Mid 3rd', value: 1700 },
  { id: 'pk-2026-3-late', label: '2026 Late 3rd', value: 1300 },
  { id: 'pk-2026-4-early', label: '2026 Early 4th', value: 900 },
  { id: 'pk-2026-4-mid', label: '2026 Mid 4th', value: 650 },
  { id: 'pk-2026-4-late', label: '2026 Late 4th', value: 400 },

  // 2027 picks
  { id: 'pk-2027-1-early', label: '2027 Early 1st', value: 5800 },
  { id: 'pk-2027-1-mid', label: '2027 Mid 1st', value: 5100 },
  { id: 'pk-2027-1-late', label: '2027 Late 1st', value: 4300 },
  { id: 'pk-2027-2-early', label: '2027 Early 2nd', value: 3200 },
  { id: 'pk-2027-2-mid', label: '2027 Mid 2nd', value: 2600 },
  { id: 'pk-2027-2-late', label: '2027 Late 2nd', value: 2000 },
  { id: 'pk-2027-3', label: '2027 3rd', value: 1500 },
  { id: 'pk-2027-4', label: '2027 4th', value: 700 },
];

export const pickById = (id: string): Pick | undefined =>
  picks.find((p) => p.id === id);
