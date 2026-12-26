import { DuolingoProgressStore } from '../types/duolingo';

export const DUOLINGO_STORAGE_KEY = 'uk_street_duolingo_v1';

export function createEmptyDuolingoStore(): DuolingoProgressStore {
  return {
    completedLessonIds: [],
    lessonBestAccuracy: {},
    totalLessonsCompleted: 0,
    freeAccess: false,
    lastLessonId: null
  };
}

export function loadDuolingoStore(): DuolingoProgressStore {
  const fallback = createEmptyDuolingoStore();
  try {
    const raw = localStorage.getItem(DUOLINGO_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<DuolingoProgressStore>;
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      lessonBestAccuracy:
        parsed.lessonBestAccuracy && typeof parsed.lessonBestAccuracy === 'object'
          ? parsed.lessonBestAccuracy
          : {},
      totalLessonsCompleted:
        typeof parsed.totalLessonsCompleted === 'number' ? parsed.totalLessonsCompleted : 0,
      freeAccess: Boolean(parsed.freeAccess),
      lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : null
    };
  } catch {
    return fallback;
  }
}

export function saveDuolingoStore(store: DuolingoProgressStore): void {
  localStorage.setItem(DUOLINGO_STORAGE_KEY, JSON.stringify(store));
}

export function recordDuolingoLessonComplete(
  lessonId: string,
  accuracy: number
): DuolingoProgressStore {
  const store = loadDuolingoStore();
  const clamped = Math.max(0, Math.min(100, Math.round(accuracy)));
  const alreadyCompleted = store.completedLessonIds.includes(lessonId);
  const completedLessonIds = alreadyCompleted
    ? store.completedLessonIds
    : [...store.completedLessonIds, lessonId];
  const prevBest = store.lessonBestAccuracy[lessonId] ?? 0;

  const updated: DuolingoProgressStore = {
    ...store,
    completedLessonIds,
    lessonBestAccuracy: {
      ...store.lessonBestAccuracy,
      [lessonId]: Math.max(prevBest, clamped)
    },
    totalLessonsCompleted: store.totalLessonsCompleted + 1,
    lastLessonId: lessonId
  };

  saveDuolingoStore(updated);
  return updated;
}

export function toggleDuolingoFreeAccess(): DuolingoProgressStore {
  const store = loadDuolingoStore();
  const updated: DuolingoProgressStore = {
    ...store,
    freeAccess: !store.freeAccess
  };
  saveDuolingoStore(updated);
  return updated;
}

export function isLessonUnlocked(
  lessonId: string,
  orderedLessonIds: string[],
  store: DuolingoProgressStore
): boolean {
  if (store.freeAccess) return true;
  if (store.completedLessonIds.includes(lessonId)) return true;
  const idx = orderedLessonIds.indexOf(lessonId);
  if (idx <= 0) return true;
  return store.completedLessonIds.includes(orderedLessonIds[idx - 1]);
}
