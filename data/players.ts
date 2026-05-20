export type Position = 'QB' | 'RB' | 'WR' | 'TE';

export type Player = {
  id: string;
  name: string;
  position: Position;
  team: string;
  age: number;
  value: number;
  trend: 'up' | 'down' | 'flat';
};

export const players: Player[] = [
  // WRs
  { id: 'p-jjettas', name: "Ja'Marr Chase", position: 'WR', team: 'CIN', age: 25, value: 9850, trend: 'up' },
  { id: 'p-jjmcm', name: 'Justin Jefferson', position: 'WR', team: 'MIN', age: 26, value: 9700, trend: 'flat' },
  { id: 'p-ceedee', name: 'CeeDee Lamb', position: 'WR', team: 'DAL', age: 26, value: 9400, trend: 'down' },
  { id: 'p-anash', name: 'Amon-Ra St. Brown', position: 'WR', team: 'DET', age: 26, value: 9050, trend: 'up' },
  { id: 'p-puka', name: 'Puka Nacua', position: 'WR', team: 'LAR', age: 24, value: 8800, trend: 'up' },
  { id: 'p-mhar', name: 'Malik Nabers', position: 'WR', team: 'NYG', age: 22, value: 8650, trend: 'up' },
  { id: 'p-naha', name: 'Nico Collins', position: 'WR', team: 'HOU', age: 26, value: 8400, trend: 'flat' },
  { id: 'p-drew', name: 'Drake London', position: 'WR', team: 'ATL', age: 24, value: 8250, trend: 'up' },
  { id: 'p-garrett', name: 'Garrett Wilson', position: 'WR', team: 'NYJ', age: 25, value: 8100, trend: 'flat' },
  { id: 'p-bday', name: 'Brian Thomas Jr.', position: 'WR', team: 'JAX', age: 23, value: 7950, trend: 'up' },
  { id: 'p-marv', name: 'Marvin Harrison Jr.', position: 'WR', team: 'ARI', age: 23, value: 7800, trend: 'flat' },
  { id: 'p-rome', name: 'Rome Odunze', position: 'WR', team: 'CHI', age: 23, value: 6800, trend: 'flat' },

  // RBs
  { id: 'p-bjak', name: 'Bijan Robinson', position: 'RB', team: 'ATL', age: 24, value: 8950, trend: 'up' },
  { id: 'p-jahmyr', name: 'Jahmyr Gibbs', position: 'RB', team: 'DET', age: 23, value: 8700, trend: 'up' },
  { id: 'p-bres', name: 'Breece Hall', position: 'RB', team: 'NYJ', age: 24, value: 7600, trend: 'down' },
  { id: 'p-saqua', name: 'Saquon Barkley', position: 'RB', team: 'PHI', age: 28, value: 7400, trend: 'up' },
  { id: 'p-derrick', name: 'Derrick Henry', position: 'RB', team: 'BAL', age: 31, value: 6900, trend: 'flat' },
  { id: 'p-deva', name: 'De\'Von Achane', position: 'RB', team: 'MIA', age: 24, value: 7800, trend: 'up' },
  { id: 'p-jonat', name: 'Jonathan Taylor', position: 'RB', team: 'IND', age: 26, value: 6700, trend: 'flat' },
  { id: 'p-jordan', name: 'Jordan Mason', position: 'RB', team: 'SF', age: 25, value: 4900, trend: 'up' },

  // QBs
  { id: 'p-mahomes', name: 'Patrick Mahomes', position: 'QB', team: 'KC', age: 30, value: 8800, trend: 'flat' },
  { id: 'p-josh', name: 'Josh Allen', position: 'QB', team: 'BUF', age: 29, value: 8600, trend: 'flat' },
  { id: 'p-jdani', name: 'Jayden Daniels', position: 'QB', team: 'WAS', age: 25, value: 8550, trend: 'up' },
  { id: 'p-cj', name: 'C.J. Stroud', position: 'QB', team: 'HOU', age: 24, value: 8200, trend: 'flat' },
  { id: 'p-burr', name: 'Joe Burrow', position: 'QB', team: 'CIN', age: 29, value: 8050, trend: 'flat' },
  { id: 'p-hurts', name: 'Jalen Hurts', position: 'QB', team: 'PHI', age: 27, value: 7900, trend: 'up' },
  { id: 'p-lamj', name: 'Lamar Jackson', position: 'QB', team: 'BAL', age: 29, value: 7700, trend: 'flat' },
  { id: 'p-bonix', name: 'Bo Nix', position: 'QB', team: 'DEN', age: 26, value: 6400, trend: 'up' },
  { id: 'p-cwill', name: 'Caleb Williams', position: 'QB', team: 'CHI', age: 24, value: 6900, trend: 'down' },
  { id: 'p-drake', name: 'Drake Maye', position: 'QB', team: 'NE', age: 23, value: 7100, trend: 'up' },

  // TEs
  { id: 'p-brock', name: 'Brock Bowers', position: 'TE', team: 'LV', age: 23, value: 8400, trend: 'up' },
  { id: 'p-laporta', name: 'Sam LaPorta', position: 'TE', team: 'DET', age: 25, value: 6900, trend: 'flat' },
  { id: 'p-trey', name: 'Trey McBride', position: 'TE', team: 'ARI', age: 26, value: 6750, trend: 'up' },
  { id: 'p-tkelce', name: 'Travis Kelce', position: 'TE', team: 'KC', age: 36, value: 4200, trend: 'down' },
  { id: 'p-kittle', name: 'George Kittle', position: 'TE', team: 'SF', age: 32, value: 5100, trend: 'flat' },
  { id: 'p-andrews', name: 'Mark Andrews', position: 'TE', team: 'BAL', age: 30, value: 4400, trend: 'down' },
];

export const playerById = (id: string): Player | undefined =>
  players.find((p) => p.id === id);
