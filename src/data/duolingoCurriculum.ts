import { DuolingoLesson, DuolingoUnit } from '../types/duolingo';
import { DUOLINGO_UNITS_B1 } from './duolingoUnitsB1';
import { DUOLINGO_UNITS_B2 } from './duolingoUnitsB2';

export const DUOLINGO_UNITS: DuolingoUnit[] = [...DUOLINGO_UNITS_B1, ...DUOLINGO_UNITS_B2];

export const ALL_DUOLINGO_LESSONS: DuolingoLesson[] = DUOLINGO_UNITS.flatMap((u) => u.lessons);

export const ALL_DUOLINGO_LESSON_IDS: string[] = ALL_DUOLINGO_LESSONS.map((l) => l.id);

export function getLessonWithUnit(lessonId: string): {
  lesson: DuolingoLesson;
  unit: DuolingoUnit;
} | null {
  for (const unit of DUOLINGO_UNITS) {
    const found = unit.lessons.find((l) => l.id === lessonId);
    if (found) return { lesson: found, unit };
  }
  return null;
}

export function getNextLessonId(currentLessonId: string): string | null {
  const idx = ALL_DUOLINGO_LESSON_IDS.indexOf(currentLessonId);
  if (idx < 0 || idx + 1 >= ALL_DUOLINGO_LESSON_IDS.length) return null;
  return ALL_DUOLINGO_LESSON_IDS[idx + 1];
}
