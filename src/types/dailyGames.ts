export type MiniGameId = 'wordle' | 'connections' | 'phrasal' | 'traps' | 'grammar';

export type GameMode = 'daily' | 'infinite';

export type CefrLevel = 'B1' | 'B2';

export type CefrFilter = 'all' | 'B1' | 'B2';

export interface WordleEntry {
  word: string;
  level: CefrLevel;
  es: string;
  hint: string;
  exampleEn: string;
  exampleEs: string;
}

export interface ConnectionsGroup {
  id: string;
  title: string;
  explanationEs: string;
  level: CefrLevel;
  difficulty: 1 | 2 | 3 | 4;
  items: [string, string, string, string];
}

export interface QuickQuestion {
  id: string;
  level: CefrLevel;
  prompt: string;
  cueEs: string;
  options: string[];
  answer: string;
  explanationEs: string;
  tag: string;
}

export interface DailyGameResult {
  date: string;
  completed: boolean;
  won: boolean;
  score: number;
  maxScore: number;
  shareGrid: string;
  detailText: string;
  savedState?: unknown;
}

export interface PerGameStats {
  dailyPlayed: number;
  dailyWon: number;
  dailyStreak: number;
  bestDailyStreak: number;
  lastDailyDate: string | null;
  infinitePlayed: number;
  infiniteBestStreak: number;
}

export interface DailyGamesStore {
  dailyResults: Record<string, Partial<Record<MiniGameId, DailyGameResult>>>;
  stats: Record<MiniGameId, PerGameStats>;
  globalDailyStreak: number;
  bestGlobalDailyStreak: number;
  lastGlobalPlayDate: string | null;
  dailyBonusClaimedDates: string[];
}

export interface MiniGameMeta {
  id: MiniGameId;
  title: string;
  shortSubtitle: string;
  description: string;
  ruleSummary: string;
  dailyTargetLabel: string;
  accentTone: 'accent' | 'pine' | 'brass' | 'crimson' | 'tarmac';
}
