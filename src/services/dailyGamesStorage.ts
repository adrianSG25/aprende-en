import {
  DailyGameResult,
  DailyGamesStore,
  MiniGameId,
  PerGameStats
} from '../types/dailyGames';

export const DAILY_GAMES_STORAGE_KEY = 'uk_street_daily_games_v1';

export const ALL_MINI_GAME_IDS: MiniGameId[] = [
  'wordle',
  'connections',
  'phrasal',
  'traps',
  'grammar'
];

function createEmptyPerGameStats(): PerGameStats {
  return {
    dailyPlayed: 0,
    dailyWon: 0,
    dailyStreak: 0,
    bestDailyStreak: 0,
    lastDailyDate: null,
    infinitePlayed: 0,
    infiniteBestStreak: 0
  };
}

export function createEmptyDailyGamesStore(): DailyGamesStore {
  return {
    dailyResults: {},
    stats: {
      wordle: createEmptyPerGameStats(),
      connections: createEmptyPerGameStats(),
      phrasal: createEmptyPerGameStats(),
      traps: createEmptyPerGameStats(),
      grammar: createEmptyPerGameStats()
    },
    globalDailyStreak: 0,
    bestGlobalDailyStreak: 0,
    lastGlobalPlayDate: null,
    dailyBonusClaimedDates: []
  };
}

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateKey(dt);
}

export function getDailyChallengeNumber(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  const target = Date.UTC(y, m - 1, d);
  const epoch = Date.UTC(2026, 0, 1);
  const diffDays = Math.floor((target - epoch) / 86_400_000) + 1;
  return Math.max(1, diffDays);
}

export function getMsUntilMidnight(): number {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
  return Math.max(0, next.getTime() - now.getTime());
}

export function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

// Hash FNV-1a de 32 bits + generador determinista Mulberry32
export function createSeededRng(seedStr: string): () => number {
  let hash = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  let state = hash || 0x9e3779b9;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function loadDailyGamesStore(): DailyGamesStore {
  const fallback = createEmptyDailyGamesStore();
  try {
    const raw = localStorage.getItem(DAILY_GAMES_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<DailyGamesStore>;
    const stats = { ...fallback.stats };
    for (const id of ALL_MINI_GAME_IDS) {
      stats[id] = {
        ...createEmptyPerGameStats(),
        ...(parsed.stats?.[id] ?? {})
      };
    }
    return {
      dailyResults: parsed.dailyResults && typeof parsed.dailyResults === 'object' ? parsed.dailyResults : {},
      stats,
      globalDailyStreak: typeof parsed.globalDailyStreak === 'number' ? parsed.globalDailyStreak : 0,
      bestGlobalDailyStreak:
        typeof parsed.bestGlobalDailyStreak === 'number' ? parsed.bestGlobalDailyStreak : 0,
      lastGlobalPlayDate: typeof parsed.lastGlobalPlayDate === 'string' ? parsed.lastGlobalPlayDate : null,
      dailyBonusClaimedDates: Array.isArray(parsed.dailyBonusClaimedDates)
        ? parsed.dailyBonusClaimedDates
        : []
    };
  } catch {
    return fallback;
  }
}

export function saveDailyGamesStore(store: DailyGamesStore): void {
  localStorage.setItem(DAILY_GAMES_STORAGE_KEY, JSON.stringify(store));
}

export function resetDailyGamesStore(): DailyGamesStore {
  const fresh = createEmptyDailyGamesStore();
  saveDailyGamesStore(fresh);
  return fresh;
}

export function getTodayCompletedCount(store: DailyGamesStore, dateKey: string): number {
  const day = store.dailyResults[dateKey];
  if (!day) return 0;
  return ALL_MINI_GAME_IDS.filter((id) => Boolean(day[id]?.completed)).length;
}

export function saveDailyInProgressState(
  gameId: MiniGameId,
  dateKey: string,
  savedState: unknown
): DailyGamesStore {
  const store = loadDailyGamesStore();
  const day = store.dailyResults[dateKey] ?? {};
  const existing = day[gameId];
  if (existing?.completed) return store;

  day[gameId] = {
    date: dateKey,
    completed: false,
    won: false,
    score: existing?.score ?? 0,
    maxScore: existing?.maxScore ?? 0,
    shareGrid: existing?.shareGrid ?? '',
    detailText: existing?.detailText ?? '',
    savedState
  };
  store.dailyResults[dateKey] = day;
  saveDailyGamesStore(store);
  return store;
}

export function recordDailyGameCompletion(
  gameId: MiniGameId,
  result: DailyGameResult
): {
  store: DailyGamesStore;
  newlyCompleted: boolean;
  allFiveCompletedToday: boolean;
} {
  const store = loadDailyGamesStore();
  const day = store.dailyResults[result.date] ?? {};
  const alreadyCompleted = Boolean(day[gameId]?.completed);

  if (alreadyCompleted) {
    return {
      store,
      newlyCompleted: false,
      allFiveCompletedToday: getTodayCompletedCount(store, result.date) === ALL_MINI_GAME_IDS.length
    };
  }

  day[gameId] = { ...result, completed: true };
  store.dailyResults[result.date] = day;

  const gameStats = { ...store.stats[gameId] };
  const yesterday = getYesterdayDateKey(result.date);
  gameStats.dailyPlayed += 1;
  if (result.won) {
    gameStats.dailyWon += 1;
    if (gameStats.lastDailyDate === result.date) {
      // Ya contabilizado hoy
    } else if (gameStats.lastDailyDate === yesterday) {
      gameStats.dailyStreak += 1;
    } else {
      gameStats.dailyStreak = 1;
    }
    gameStats.bestDailyStreak = Math.max(gameStats.bestDailyStreak, gameStats.dailyStreak);
  } else {
    gameStats.dailyStreak = 0;
  }
  gameStats.lastDailyDate = result.date;
  store.stats[gameId] = gameStats;

  // Racha global diaria: días consecutivos completando al menos 1 reto diario
  if (store.lastGlobalPlayDate !== result.date) {
    if (store.lastGlobalPlayDate === yesterday) {
      store.globalDailyStreak += 1;
    } else {
      store.globalDailyStreak = 1;
    }
    store.bestGlobalDailyStreak = Math.max(store.bestGlobalDailyStreak, store.globalDailyStreak);
    store.lastGlobalPlayDate = result.date;
  }

  saveDailyGamesStore(store);

  return {
    store,
    newlyCompleted: true,
    allFiveCompletedToday: getTodayCompletedCount(store, result.date) === ALL_MINI_GAME_IDS.length
  };
}

export function recordInfiniteProgress(
  gameId: MiniGameId,
  currentStreak: number,
  roundsDelta = 1
): DailyGamesStore {
  const store = loadDailyGamesStore();
  const gameStats = { ...store.stats[gameId] };
  gameStats.infinitePlayed += roundsDelta;
  gameStats.infiniteBestStreak = Math.max(gameStats.infiniteBestStreak, currentStreak);
  store.stats[gameId] = gameStats;
  saveDailyGamesStore(store);
  return store;
}

export function claimDailyFullBonus(dateKey: string): {
  store: DailyGamesStore;
  claimed: boolean;
} {
  const store = loadDailyGamesStore();
  if (store.dailyBonusClaimedDates.includes(dateKey)) {
    return { store, claimed: false };
  }
  store.dailyBonusClaimedDates = [...store.dailyBonusClaimedDates, dateKey].slice(-60);
  saveDailyGamesStore(store);
  return { store, claimed: true };
}
