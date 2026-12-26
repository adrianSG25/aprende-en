export const WRITING_ENTRIES_KEY = 'uk_street_writing_entries_v1';
export const SPELLING_VAULT_KEY = 'uk_street_spelling_mistakes_v1';

export interface SavedWritingEntry {
  id: string;
  questionId: string;
  questionEn: string;
  date: string;
  content: string;
  wordCount: number;
  spellingErrorsFound: number;
  aiScore?: number;
  aiCorrected?: string;
}

export interface PersonalSpellingMistake {
  word: string;
  lastWrong: string;
  ruleEs: string;
  failCount: number;
  consecutiveCorrect: number;
  mastered: boolean;
  updatedAt: string;
}

export function loadWritingEntries(): SavedWritingEntry[] {
  try {
    const raw = localStorage.getItem(WRITING_ENTRIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveWritingEntry(entry: SavedWritingEntry): SavedWritingEntry[] {
  const current = loadWritingEntries().filter((e) => e.id !== entry.id);
  const updated = [entry, ...current].slice(0, 50);
  localStorage.setItem(WRITING_ENTRIES_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteWritingEntry(entryId: string): SavedWritingEntry[] {
  const updated = loadWritingEntries().filter((e) => e.id !== entryId);
  localStorage.setItem(WRITING_ENTRIES_KEY, JSON.stringify(updated));
  return updated;
}

export function loadSpellingVault(): PersonalSpellingMistake[] {
  try {
    const raw = localStorage.getItem(SPELLING_VAULT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSpellingVault(items: PersonalSpellingMistake[]): void {
  localStorage.setItem(SPELLING_VAULT_KEY, JSON.stringify(items));
}

export function recordSpellingMistake(
  wrong: string,
  right: string,
  ruleEs: string
): PersonalSpellingMistake[] {
  const cleanRight = right.trim();
  if (!cleanRight || cleanRight.length < 2) return loadSpellingVault();

  const items = loadSpellingVault();
  const key = cleanRight.toLowerCase();
  const idx = items.findIndex((m) => m.word.toLowerCase() === key);
  const now = new Date().toISOString();

  if (idx >= 0) {
    items[idx] = {
      ...items[idx],
      lastWrong: wrong.trim(),
      ruleEs: ruleEs || items[idx].ruleEs,
      failCount: items[idx].failCount + 1,
      consecutiveCorrect: 0,
      mastered: false,
      updatedAt: now
    };
  } else {
    items.unshift({
      word: cleanRight,
      lastWrong: wrong.trim(),
      ruleEs,
      failCount: 1,
      consecutiveCorrect: 0,
      mastered: false,
      updatedAt: now
    });
  }

  const trimmed = items.slice(0, 120);
  saveSpellingVault(trimmed);
  return trimmed;
}

export function recordSpellingCorrect(word: string): PersonalSpellingMistake[] {
  const key = word.trim().toLowerCase();
  const items = loadSpellingVault();
  const idx = items.findIndex((m) => m.word.toLowerCase() === key);
  if (idx < 0) return items;

  const nextStreak = items[idx].consecutiveCorrect + 1;
  items[idx] = {
    ...items[idx],
    consecutiveCorrect: nextStreak,
    mastered: nextStreak >= 2,
    updatedAt: new Date().toISOString()
  };
  saveSpellingVault(items);
  return items;
}
