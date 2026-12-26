export interface WordBankExercise {
  id: string;
  type: 'word_bank';
  promptEs: string;
  answerEn: string;
  acceptedAnswers?: string[];
  tiles: string[];
  hintEs?: string;
  explanationEs: string;
}

export interface SpeakExercise {
  id: string;
  type: 'speak';
  sentenceEn: string;
  translationEs: string;
  tipEs: string;
}

export interface ListenExercise {
  id: string;
  type: 'listen';
  audioTextEn: string;
  translationEs: string;
  tiles: string[];
  explanationEs: string;
}

export interface MatchPairsExercise {
  id: string;
  type: 'match_pairs';
  promptEs: string;
  pairs: { en: string; es: string }[];
  explanationEs: string;
}

export interface SelectCardExercise {
  id: string;
  type: 'select_card';
  promptEn: string;
  cueEs: string;
  options: string[];
  answer: string;
  explanationEs: string;
  speakPrompt?: boolean;
}

export interface TranslateTypeExercise {
  id: string;
  type: 'translate_type';
  promptEs: string;
  acceptedAnswers: string[];
  idealAnswerEn: string;
  hintEs?: string;
  explanationEs: string;
}

export type DuolingoExercise =
  | WordBankExercise
  | SpeakExercise
  | ListenExercise
  | MatchPairsExercise
  | SelectCardExercise
  | TranslateTypeExercise;

export interface DuolingoLesson {
  id: string;
  unitId: string;
  number: number;
  title: string;
  subtitle: string;
  level: 'B1' | 'B2';
  xpReward: number;
  exercises: DuolingoExercise[];
}

export interface DuolingoUnit {
  id: string;
  section: 'B1' | 'B2';
  number: number;
  title: string;
  subtitle: string;
  description: string;
  accentTone: 'pine' | 'accent' | 'brass' | 'crimson';
  lessons: DuolingoLesson[];
}

export interface DuolingoProgressStore {
  completedLessonIds: string[];
  lessonBestAccuracy: Record<string, number>;
  totalLessonsCompleted: number;
  freeAccess: boolean;
  lastLessonId: string | null;
}
