import React, { useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  DuolingoExercise,
  DuolingoLesson
} from '../../types/duolingo';
import { checkAnswer, normalizeAnswer } from '../../utils/answerChecker';
import {
  evaluateSpokenMatch,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakEnglish,
  startEnglishSpeechRecognition
} from '../../utils/speechUtils';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Heart,
  Headphones,
  Keyboard,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Trophy,
  Turtle,
  Volume2,
  X,
  XCircle
} from 'lucide-react';

interface QueueItem {
  exercise: DuolingoExercise;
  isRetry: boolean;
}

interface DuolingoLessonRunnerProps {
  lesson: DuolingoLesson;
  unitTitle: string;
  onFinish: (accuracy: number, xpEarned: number, quidsEarned: number) => void;
  onNextLesson?: () => void;
  hasNextLesson: boolean;
  onExit: () => void;
}

function deterministicShuffle<T>(items: T[], seed: string): T[] {
  let hash = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  let state = hash || 1;
  const rng = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getExerciseTypeLabel(type: DuolingoExercise['type']): string {
  switch (type) {
    case 'word_bank':
      return 'Ordena las tarjetas';
    case 'speak':
      return 'Habla en inglés';
    case 'listen':
      return 'Escucha y escribe';
    case 'match_pairs':
      return 'Empareja';
    case 'select_card':
      return 'Elige la correcta';
    case 'translate_type':
      return 'Traduce escribiendo';
  }
}

export const DuolingoLessonRunner: React.FC<DuolingoLessonRunnerProps> = ({
  lesson,
  unitTitle,
  onFinish,
  onNextLesson,
  hasNextLesson,
  onExit
}) => {
  const [queue, setQueue] = useState<QueueItem[]>(() =>
    lesson.exercises.map((exercise) => ({ exercise, isRetry: false }))
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [combo, setCombo] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [skippedCount, setSkippedCount] = useState(0);
  const [completedUnique, setCompletedUnique] = useState(0);
  const [lessonState, setLessonState] = useState<'playing' | 'out_of_hearts' | 'done'>('playing');
  const [feedback, setFeedback] = useState<{
    status: 'correct' | 'wrong' | 'skipped';
    title: string;
    detail: string;
  } | null>(null);

  // Estados específicos de ejercicio (reseteados al cambiar de índice)
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [listenMode, setListenMode] = useState<'tiles' | 'type'>('tiles');

  // Emparejar
  const [selectedEn, setSelectedEn] = useState<string | null>(null);
  const [selectedEs, setSelectedEs] = useState<string | null>(null);
  const [matchedEn, setMatchedEn] = useState<string[]>([]);
  const [pairError, setPairError] = useState<string | null>(null);

  // Voz
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [spokenWords, setSpokenWords] = useState<{ word: string; matched: boolean }[] | null>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const finishCalledRef = useRef(false);
  const typeInputRef = useRef<HTMLInputElement>(null);

  const currentItem = queue[currentIdx];
  const exercise = currentItem?.exercise;
  const totalUnique = lesson.exercises.length;
  const canSpeak = isSpeechRecognitionSupported();
  const canTts = isSpeechSynthesisSupported();

  const stopMic = useCallback(() => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setIsListening(false);
  }, []);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (isSpeechSynthesisSupported()) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const resetExerciseState = useCallback(() => {
    stopMic();
    setFeedback(null);
    setPickedIndices([]);
    setSelectedOption(null);
    setTypedAnswer('');
    setListenMode('tiles');
    setSelectedEn(null);
    setSelectedEs(null);
    setMatchedEn([]);
    setPairError(null);
    setSpokenText('');
    setSpeechError(null);
    setSpokenWords(null);
  }, [stopMic]);

  const registerOutcome = useCallback(
    (isCorrect: boolean, detail: string, titleOverride?: string) => {
      if (!currentItem) return;
      if (isCorrect) {
        if (!currentItem.isRetry) {
          setFirstTryCorrect((prev) => prev + 1);
        }
        setCompletedUnique((prev) => Math.min(totalUnique, prev + 1));
        setCombo((prev) => prev + 1);
        setFeedback({
          status: 'correct',
          title: titleOverride ?? (combo >= 2 ? `¡Genial! (${combo + 1} seguidas)` : '¡Correcto!'),
          detail
        });
      } else {
        setCombo(0);
        const nextHearts = Math.max(0, hearts - 1);
        setHearts(nextHearts);
        setQueue((prev) => [...prev, { exercise: currentItem.exercise, isRetry: true }]);
        setFeedback({
          status: 'wrong',
          title: titleOverride ?? 'Repasaremos esta en un momento',
          detail
        });
        if (nextHearts === 0) {
          // Mostrar brevemente el fallo antes de ofrecer recargar corazones
        }
      }
    },
    [currentItem, totalUnique, combo, hearts]
  );

  const handleContinue = useCallback(() => {
    if (!feedback) return;
    if (hearts === 0) {
      setLessonState('out_of_hearts');
      return;
    }

    const nextIdx = currentIdx + 1;
    if (nextIdx >= queue.length) {
      setLessonState('done');
      if (!finishCalledRef.current) {
        finishCalledRef.current = true;
        const gradable = Math.max(1, totalUnique - skippedCount);
        const accuracy = Math.min(100, Math.round((firstTryCorrect / gradable) * 100));
        const xpEarned = lesson.xpReward + (accuracy === 100 ? 10 : 0);
        const quidsEarned = accuracy >= 80 ? 3 : 2;
        onFinish(accuracy, xpEarned, quidsEarned);
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReduced) {
          confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 } });
        }
      }
      return;
    }

    resetExerciseState();
    setCurrentIdx(nextIdx);
  }, [
    feedback,
    hearts,
    currentIdx,
    queue.length,
    totalUnique,
    skippedCount,
    firstTryCorrect,
    lesson.xpReward,
    onFinish,
    resetExerciseState
  ]);

  const handleSkipSpeak = useCallback(() => {
    stopMic();
    setSkippedCount((prev) => prev + 1);
    setCompletedUnique((prev) => Math.min(totalUnique, prev + 1));
    setFeedback({
      status: 'skipped',
      title: 'Ejercicio de voz saltado',
      detail: exercise?.type === 'speak' ? `Frase: "${exercise.sentenceEn}"` : ''
    });
  }, [stopMic, totalUnique, exercise]);

  const handleCheck = useCallback(() => {
    if (!exercise || feedback) return;

    if (exercise.type === 'word_bank') {
      if (pickedIndices.length === 0) return;
      const shuffledTiles = deterministicShuffle(exercise.tiles, exercise.id);
      const userSentence = pickedIndices.map((idx) => shuffledTiles[idx]).join(' ');
      const ok = checkAnswer(userSentence, [
        exercise.answerEn,
        ...(exercise.acceptedAnswers ?? [])
      ]);
      if (canTts) speakEnglish(exercise.answerEn, 1);
      registerOutcome(
        ok,
        ok
          ? exercise.explanationEs
          : `Correcta: "${exercise.answerEn}". ${exercise.explanationEs}`
      );
    } else if (exercise.type === 'listen') {
      const shuffledTiles = deterministicShuffle(exercise.tiles, exercise.id);
      const userSentence =
        listenMode === 'tiles'
          ? pickedIndices.map((idx) => shuffledTiles[idx]).join(' ')
          : typedAnswer.trim();
      if (!userSentence) return;
      const ok = normalizeAnswer(userSentence) === normalizeAnswer(exercise.audioTextEn) ||
        checkAnswer(userSentence, [exercise.audioTextEn]);
      registerOutcome(
        ok,
        ok
          ? `${exercise.translationEs} — ${exercise.explanationEs}`
          : `Era: "${exercise.audioTextEn}" (${exercise.translationEs}).`
      );
    } else if (exercise.type === 'select_card') {
      if (!selectedOption) return;
      const ok = selectedOption === exercise.answer;
      registerOutcome(
        ok,
        ok
          ? exercise.explanationEs
          : `Correcta: "${exercise.answer}". ${exercise.explanationEs}`
      );
    } else if (exercise.type === 'translate_type') {
      if (!typedAnswer.trim()) return;
      const ok = checkAnswer(typedAnswer, [
        exercise.idealAnswerEn,
        ...exercise.acceptedAnswers
      ]);
      if (canTts) speakEnglish(exercise.idealAnswerEn, 1);
      registerOutcome(
        ok,
        ok
          ? `${exercise.idealAnswerEn} — ${exercise.explanationEs}`
          : `Mejor respuesta: "${exercise.idealAnswerEn}". ${exercise.explanationEs}`
      );
    }
  }, [
    exercise,
    feedback,
    pickedIndices,
    listenMode,
    typedAnswer,
    selectedOption,
    canTts,
    registerOutcome
  ]);

  const handlePairClick = (side: 'en' | 'es', value: string) => {
    if (!exercise || exercise.type !== 'match_pairs' || feedback) return;
    setPairError(null);

    const nextEn = side === 'en' ? (selectedEn === value ? null : value) : selectedEn;
    const nextEs = side === 'es' ? (selectedEs === value ? null : value) : selectedEs;

    if (side === 'en') setSelectedEn(nextEn);
    if (side === 'es') setSelectedEs(nextEs);

    if (nextEn && nextEs) {
      const pair = exercise.pairs.find((p) => p.en === nextEn);
      if (pair && pair.es === nextEs) {
        const nextMatched = [...matchedEn, nextEn];
        setMatchedEn(nextMatched);
        setSelectedEn(null);
        setSelectedEs(null);
        if (nextMatched.length === exercise.pairs.length) {
          registerOutcome(true, exercise.explanationEs, '¡Todas emparejadas!');
        }
      } else {
        setPairError('No coinciden. Pierdes 1 corazón, vuelve a probar.');
        setHearts((prev) => {
          const next = Math.max(0, prev - 1);
          if (next === 0) {
            setFeedback({
              status: 'wrong',
              title: 'Sin corazones',
              detail: exercise.explanationEs
            });
          }
          return next;
        });
        setCombo(0);
        setSelectedEn(null);
        setSelectedEs(null);
      }
    }
  };

  const handleStartMic = () => {
    if (!exercise || exercise.type !== 'speak' || feedback) return;
    setSpeechError(null);
    setSpokenText('');
    setSpokenWords(null);

    if (isListening) {
      stopMic();
      return;
    }

    const controller = startEnglishSpeechRecognition({
      onInterim: (text) => setSpokenText(text),
      onFinal: (text) => {
        setSpokenText(text);
        const res = evaluateSpokenMatch(text, exercise.sentenceEn);
        setSpokenWords(res.words);
        setIsListening(false);
        if (res.passed) {
          registerOutcome(
            true,
            `Escuchado: "${text}" (${Math.round(res.ratio * 100)} %).`,
            '¡Buena pronunciación!'
          );
        } else {
          registerOutcome(
            false,
            `Escuchado: "${text}" (${Math.round(res.ratio * 100)} %). Inténtalo despacio o usa "No puedo hablar ahora".`,
            'Casi, repitámosla'
          );
        }
      },
      onError: (code) => {
        setIsListening(false);
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setSpeechError('Permiso de micrófono denegado. Puedes usar "No puedo hablar ahora".');
        } else {
          setSpeechError('No se captó bien la voz. Prueba otra vez o salta el ejercicio.');
        }
      },
      onEnd: () => {
        setIsListening(false);
      }
    });

    if (!controller) {
      setSpeechError('Tu navegador no admite reconocimiento de voz. Usa "No puedo hablar ahora".');
      return;
    }
    recognitionRef.current = controller;
    setIsListening(true);
  };

  // Atajos de teclado: 1-4 para tarjetas y Enter para comprobar/continuar
  useEffect(() => {
    if (lessonState !== 'playing' || !exercise) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      const target = e.target;

      if (feedback) {
        if (e.key === 'Enter') {
          if (target instanceof HTMLElement && target.closest('button[aria-keyshortcuts="Enter"]')) {
            return;
          }
          e.preventDefault();
          handleContinue();
        }
        return;
      }

      if (exercise.type === 'select_card') {
        if (target instanceof HTMLElement && target.closest('input, textarea, select')) return;
        const opts = deterministicShuffle(exercise.options, exercise.id);
        const num = Number(e.key);
        if (num >= 1 && num <= opts.length) {
          e.preventDefault();
          setSelectedOption(opts[num - 1]);
          return;
        }
      }

      if (e.key === 'Enter') {
        if (target instanceof HTMLElement && target.closest('button')) return;
        if (exercise.type === 'translate_type' || (exercise.type === 'listen' && listenMode === 'type')) {
          if (typedAnswer.trim()) {
            e.preventDefault();
            handleCheck();
          }
        } else if (exercise.type === 'select_card' && selectedOption) {
          e.preventDefault();
          handleCheck();
        } else if (exercise.type === 'word_bank' && pickedIndices.length > 0) {
          e.preventDefault();
          handleCheck();
        } else if (exercise.type === 'listen' && listenMode === 'tiles' && pickedIndices.length > 0) {
          e.preventDefault();
          handleCheck();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    lessonState,
    exercise,
    feedback,
    handleContinue,
    handleCheck,
    listenMode,
    typedAnswer,
    selectedOption,
    pickedIndices.length
  ]);

  // Pantalla sin corazones
  if (lessonState === 'out_of_hearts') {
    return (
      <div className="max-w-lg mx-auto card p-6 sm:p-8 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-[var(--crimson-soft)] border border-[var(--crimson-border)] text-[var(--crimson)] flex items-center justify-center mx-auto">
          <Heart className="w-7 h-7 fill-current" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h3 className="font-display text-2xl font-bold text-[var(--ink)]">
            Te has quedado sin vidas
          </h3>
          <p className="text-sm text-[var(--ink-muted)]">
            No pasa nada: recarga tus 5 vidas para terminar la lección o vuelve al camino.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <button type="button" onClick={onExit} className="btn btn-secondary flex-1">
            Salir al camino
          </button>
          <button
            type="button"
            onClick={() => {
              setHearts(5);
              resetExerciseState();
              setLessonState('playing');
            }}
            className="btn btn-primary flex-1"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Recargar 5 vidas</span>
          </button>
        </div>
      </div>
    );
  }

  // Pantalla de lección completada
  if (lessonState === 'done') {
    const gradable = Math.max(1, totalUnique - skippedCount);
    const accuracy = Math.min(100, Math.round((firstTryCorrect / gradable) * 100));
    const xpEarned = lesson.xpReward + (accuracy === 100 ? 10 : 0);
    const quidsEarned = accuracy >= 80 ? 3 : 2;

    return (
      <div className="max-w-lg mx-auto card p-6 sm:p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[var(--pine-soft)] border border-[var(--pine-border)] text-[var(--pine)] flex items-center justify-center mx-auto">
          <Trophy className="w-8 h-8" aria-hidden="true" />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-mono font-semibold text-[var(--pine)] uppercase">
            Lección completada · {lesson.level}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)]">
            {lesson.title}
          </h3>
          <p className="text-sm text-[var(--ink-muted)]">{unitTitle}</p>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="inset-well p-3">
            <span className="text-[11px] font-medium text-[var(--ink-muted)] block">Precisión</span>
            <strong className="font-display text-xl font-bold text-[var(--pine)] tabular-nums">
              {accuracy}%
            </strong>
          </div>
          <div className="inset-well p-3">
            <span className="text-[11px] font-medium text-[var(--ink-muted)] block">XP ganados</span>
            <strong className="font-display text-xl font-bold text-[var(--brass)] tabular-nums">
              +{xpEarned}
            </strong>
          </div>
          <div className="inset-well p-3">
            <span className="text-[11px] font-medium text-[var(--ink-muted)] block">Quids</span>
            <strong className="font-display text-xl font-bold text-[var(--accent)] tabular-nums">
              +{quidsEarned}
            </strong>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          <button type="button" onClick={onExit} className="btn btn-secondary flex-1">
            Volver al camino
          </button>
          {hasNextLesson && onNextLesson && (
            <button type="button" onClick={onNextLesson} className="btn btn-primary flex-1">
              <span>Siguiente lección</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    );
  }

  if (!exercise) return null;

  const progressPct = Math.round((completedUnique / Math.max(1, totalUnique)) * 100);
  const canCheck =
    exercise.type === 'word_bank'
      ? pickedIndices.length > 0
      : exercise.type === 'select_card'
        ? selectedOption !== null
        : exercise.type === 'listen'
          ? listenMode === 'tiles'
            ? pickedIndices.length > 0
            : typedAnswer.trim().length > 0
          : exercise.type === 'translate_type'
            ? typedAnswer.trim().length > 0
            : false;

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* Barra superior estilo Duolingo */}
      <div className="card px-3.5 py-2.5 flex items-center gap-3">
        <button
          type="button"
          onClick={onExit}
          aria-label="Salir de la lección"
          className="icon-btn !min-w-[38px] !min-h-[38px]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex-1 space-y-1">
          <div className="h-3 rounded-full bg-[var(--surface-2)] overflow-hidden border border-[var(--border)]">
            <div
              className="h-full bg-[var(--pine)] rounded-full transition-all duration-300"
              style={{ width: `${Math.max(4, progressPct)}%` }}
            />
          </div>
        </div>

        {combo >= 2 && (
          <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[var(--brass)] tabular-nums">
            <Flame className="w-4 h-4" aria-hidden="true" />
            {combo}
          </span>
        )}

        <span className="inline-flex items-center gap-1 text-sm font-bold text-[var(--crimson)] tabular-nums shrink-0">
          <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
          {hearts}
        </span>
      </div>

      {/* Tarjeta principal del ejercicio */}
      <section className="card p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)]">
              {getExerciseTypeLabel(exercise.type)}
            </span>
            {currentItem.isRetry && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-[var(--brass-soft)] border border-[var(--brass-border)] text-[var(--brass)]">
                Repaso de fallo
              </span>
            )}
          </div>
          <span className="text-xs text-[var(--ink-subtle)] font-medium">
            {lesson.level} · {lesson.title}
          </span>
        </div>

        {/* ---------- 1. WORD BANK ---------- */}
        {exercise.type === 'word_bank' && (() => {
          const shuffledTiles = deterministicShuffle(exercise.tiles, exercise.id);
          return (
            <div className="space-y-4">
              <div className="inset-well p-4 text-center space-y-1">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)]">
                  {exercise.promptEs}
                </h3>
                {exercise.hintEs && (
                  <p className="text-xs text-[var(--ink-muted)]">Pista: {exercise.hintEs}</p>
                )}
              </div>

              {/* Zona de respuesta */}
              <div className="min-h-[68px] p-3 rounded-xl border-2 border-dashed border-[var(--border-strong)] bg-[var(--surface-2)]/50 flex flex-wrap gap-2 items-center">
                {pickedIndices.length === 0 ? (
                  <span className="text-xs text-[var(--ink-subtle)] mx-auto">
                    Toca las tarjetas de abajo para formar la frase
                  </span>
                ) : (
                  pickedIndices.map((tileIdx) => (
                    <button
                      key={`sel-${tileIdx}`}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() =>
                        setPickedIndices((prev) => prev.filter((i) => i !== tileIdx))
                      }
                      className="px-3 py-2 rounded-xl bg-[var(--tarmac)] text-white text-sm font-semibold border border-[var(--tarmac)]"
                    >
                      {shuffledTiles[tileIdx]}
                    </button>
                  ))
                )}
              </div>

              {/* Banco de tarjetas */}
              <div className="flex flex-wrap justify-center gap-2">
                {shuffledTiles.map((word, idx) => {
                  const used = pickedIndices.includes(idx);
                  return (
                    <button
                      key={`tile-${idx}`}
                      type="button"
                      disabled={used || Boolean(feedback)}
                      onClick={() => setPickedIndices((prev) => [...prev, idx])}
                      className={`px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${
                        used
                          ? 'bg-[var(--surface-2)] border-[var(--border)] text-transparent pointer-events-none'
                          : 'bg-[var(--surface)] border-[var(--border-strong)] text-[var(--ink)] hover:bg-[var(--surface-2)]'
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* ---------- 2. SPEAK (HABLAR) ---------- */}
        {exercise.type === 'speak' && (
          <div className="space-y-4 text-center">
            <div className="inset-well p-4 sm:p-5 space-y-2">
              <p className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)]">
                {exercise.sentenceEn}
              </p>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)]">{exercise.translationEs}</p>
              <p className="text-xs text-[var(--accent)] font-medium">{exercise.tipEs}</p>
            </div>

            {canTts && (
              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => speakEnglish(exercise.sentenceEn, 1)}
                  className="btn btn-secondary btn-sm"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>Escuchar modelo</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish(exercise.sentenceEn, 0.72)}
                  className="btn btn-secondary btn-sm"
                >
                  <Turtle className="w-4 h-4" aria-hidden="true" />
                  <span>Lento</span>
                </button>
              </div>
            )}

            {!feedback && (
              <div className="space-y-3 pt-1">
                {canSpeak ? (
                  <button
                    type="button"
                    onClick={handleStartMic}
                    className={`btn w-full max-w-xs mx-auto ${
                      isListening
                        ? 'bg-[var(--crimson)] text-white hover:bg-[var(--crimson-hover)]'
                        : 'btn-primary'
                    }`}
                  >
                    {isListening ? (
                      <>
                        <MicOff className="w-4 h-4" aria-hidden="true" />
                        <span>Escuchando… (pulsa para parar)</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4" aria-hidden="true" />
                        <span>Pulsar para hablar</span>
                      </>
                    )}
                  </button>
                ) : (
                  <p className="text-xs text-[var(--brass)] bg-[var(--brass-soft)] border border-[var(--brass-border)] rounded-xl p-3">
                    Este navegador no soporta reconocimiento de voz integrado (funciona mejor en Chrome/Edge). Puedes escuchar el modelo y pulsar «No puedo hablar ahora».
                  </p>
                )}

                {spokenText && (
                  <p className="text-xs text-[var(--ink-muted)] italic">
                    Detectado: “{spokenText}”
                  </p>
                )}

                {speechError && (
                  <p className="text-xs font-semibold text-[var(--crimson)]">{speechError}</p>
                )}

                <div>
                  <button
                    type="button"
                    onClick={handleSkipSpeak}
                    className="text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] underline"
                  >
                    No puedo hablar ahora
                  </button>
                </div>
              </div>
            )}

            {spokenWords && (
              <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                {spokenWords.map((w, idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-1 rounded-lg text-xs font-semibold border ${
                      w.matched
                        ? 'bg-[var(--pine-soft)] border-[var(--pine-border)] text-[var(--pine)]'
                        : 'bg-[var(--crimson-soft)] border-[var(--crimson-border)] text-[var(--crimson)]'
                    }`}
                  >
                    {w.word}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ---------- 3. LISTEN (ESCUCHAR) ---------- */}
        {exercise.type === 'listen' && (() => {
          const shuffledTiles = deterministicShuffle(exercise.tiles, exercise.id);
          return (
            <div className="space-y-4">
              <div className="inset-well p-4 text-center space-y-3">
                <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[var(--ink-muted)]">
                  <Headphones className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>Escucha y reconstruye la frase en inglés</span>
                </div>

                <div className="flex justify-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => speakEnglish(exercise.audioTextEn, 1)}
                    className="btn btn-primary btn-sm"
                  >
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    <span>Escuchar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(exercise.audioTextEn, 0.68)}
                    className="btn btn-secondary btn-sm"
                  >
                    <Turtle className="w-4 h-4" aria-hidden="true" />
                    <span>Lento</span>
                  </button>
                </div>

                {!canTts && (
                  <p className="text-xs text-[var(--brass)]">
                    Tu navegador no tiene síntesis de voz; guía de significado: “{exercise.translationEs}”.
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={Boolean(feedback)}
                  onClick={() => {
                    setListenMode((prev) => (prev === 'tiles' ? 'type' : 'tiles'));
                    setPickedIndices([]);
                    setTypedAnswer('');
                  }}
                  className="text-xs font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1"
                >
                  <Keyboard className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{listenMode === 'tiles' ? 'Prefiero escribir' : 'Usar tarjetas'}</span>
                </button>
              </div>

              {listenMode === 'tiles' ? (
                <>
                  <div className="min-h-[64px] p-3 rounded-xl border-2 border-dashed border-[var(--border-strong)] bg-[var(--surface-2)]/50 flex flex-wrap gap-2 items-center">
                    {pickedIndices.length === 0 ? (
                      <span className="text-xs text-[var(--ink-subtle)] mx-auto">
                        Toca las palabras que oigas
                      </span>
                    ) : (
                      pickedIndices.map((tileIdx) => (
                        <button
                          key={`lsel-${tileIdx}`}
                          type="button"
                          disabled={Boolean(feedback)}
                          onClick={() =>
                            setPickedIndices((prev) => prev.filter((i) => i !== tileIdx))
                          }
                          className="px-3 py-2 rounded-xl bg-[var(--tarmac)] text-white text-sm font-semibold"
                        >
                          {shuffledTiles[tileIdx]}
                        </button>
                      ))
                    )}
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    {shuffledTiles.map((word, idx) => {
                      const used = pickedIndices.includes(idx);
                      return (
                        <button
                          key={`ltile-${idx}`}
                          type="button"
                          disabled={used || Boolean(feedback)}
                          onClick={() => setPickedIndices((prev) => [...prev, idx])}
                          className={`px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${
                            used
                              ? 'bg-[var(--surface-2)] border-[var(--border)] text-transparent pointer-events-none'
                              : 'bg-[var(--surface)] border-[var(--border-strong)] text-[var(--ink)] hover:bg-[var(--surface-2)]'
                          }`}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <input
                  ref={typeInputRef}
                  type="text"
                  value={typedAnswer}
                  onChange={(e) => setTypedAnswer(e.target.value)}
                  disabled={Boolean(feedback)}
                  placeholder="Escribe exactamente lo que oyes…"
                  className="input-field text-center font-semibold"
                  autoComplete="off"
                  spellCheck={false}
                />
              )}
            </div>
          );
        })()}

        {/* ---------- 4. MATCH PAIRS ---------- */}
        {exercise.type === 'match_pairs' && (() => {
          const enItems = deterministicShuffle(
            exercise.pairs.map((p) => p.en),
            `${exercise.id}-en`
          );
          const esItems = deterministicShuffle(
            exercise.pairs.map((p) => p.es),
            `${exercise.id}-es`
          );
          const matchedEsSet = new Set(
            exercise.pairs.filter((p) => matchedEn.includes(p.en)).map((p) => p.es)
          );

          return (
            <div className="space-y-4">
              <p className="font-display text-base sm:text-lg font-bold text-[var(--ink)] text-center">
                {exercise.promptEs}
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  {enItems.map((en) => {
                    const isMatched = matchedEn.includes(en);
                    const isSel = selectedEn === en;
                    return (
                      <button
                        key={en}
                        type="button"
                        disabled={isMatched || Boolean(feedback)}
                        onClick={() => handlePairClick('en', en)}
                        className={`w-full min-h-[50px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                          isMatched
                            ? 'bg-[var(--pine-soft)] border-[var(--pine-border)] text-[var(--pine)] opacity-65'
                            : isSel
                              ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                              : 'bg-[var(--surface)] border-[var(--border-strong)] text-[var(--ink)] hover:bg-[var(--surface-2)]'
                        }`}
                      >
                        {en}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  {esItems.map((es) => {
                    const isMatched = matchedEsSet.has(es);
                    const isSel = selectedEs === es;
                    return (
                      <button
                        key={es}
                        type="button"
                        disabled={isMatched || Boolean(feedback)}
                        onClick={() => handlePairClick('es', es)}
                        className={`w-full min-h-[50px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                          isMatched
                            ? 'bg-[var(--pine-soft)] border-[var(--pine-border)] text-[var(--pine)] opacity-65'
                            : isSel
                              ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                              : 'bg-[var(--surface)] border-[var(--border-strong)] text-[var(--ink)] hover:bg-[var(--surface-2)]'
                        }`}
                      >
                        {es}
                      </button>
                    );
                  })}
                </div>
              </div>

              {pairError && (
                <p className="text-center text-xs font-semibold text-[var(--crimson)]">
                  {pairError}
                </p>
              )}
            </div>
          );
        })()}

        {/* ---------- 5. SELECT CARD ---------- */}
        {exercise.type === 'select_card' && (() => {
          const opts = deterministicShuffle(exercise.options, exercise.id);
          return (
            <div className="space-y-4">
              <div className="inset-well p-4 sm:p-5 text-center space-y-1.5">
                <span className="text-xs font-medium text-[var(--ink-muted)] block">
                  Pista: <strong className="text-[var(--ink)]">{exercise.cueEs}</strong>
                </span>
                <p className="font-display text-lg sm:text-xl font-bold text-[var(--ink)]">
                  {exercise.promptEn}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {opts.map((opt, idx) => {
                  const isSel = selectedOption === opt;
                  const isRight = opt === exercise.answer;
                  let cls =
                    'bg-[var(--surface)] border-[var(--border-strong)] text-[var(--ink)] hover:bg-[var(--surface-2)]';
                  if (feedback) {
                    if (isRight) cls = 'bg-[var(--pine-soft)] border-[var(--pine)] text-[var(--pine)]';
                    else if (isSel) cls = 'bg-[var(--crimson-soft)] border-[var(--crimson)] text-[var(--crimson)]';
                    else cls = 'bg-[var(--surface-2)] border-[var(--border)] text-[var(--ink-subtle)] opacity-70';
                  } else if (isSel) {
                    cls = 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => setSelectedOption(opt)}
                      className={`min-h-[50px] px-3.5 py-2.5 rounded-xl border text-left text-sm font-semibold flex items-center gap-2.5 transition-colors ${cls}`}
                    >
                      <span className="w-6 h-6 rounded-md bg-[var(--surface-2)] border border-[var(--border)] font-mono text-xs text-[var(--ink-muted)] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* ---------- 6. TRANSLATE TYPE ---------- */}
        {exercise.type === 'translate_type' && (
          <div className="space-y-4">
            <div className="inset-well p-4 sm:p-5 text-center space-y-1.5">
              <span className="text-xs font-medium text-[var(--ink-muted)] block">
                Escribe esta frase en inglés
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)]">
                {exercise.promptEs}
              </h3>
              {exercise.hintEs && (
                <p className="text-xs text-[var(--accent)] font-medium">Pista: {exercise.hintEs}</p>
              )}
            </div>

            <input
              ref={typeInputRef}
              id="duolingo-type-input"
              type="text"
              value={typedAnswer}
              onChange={(e) => setTypedAnswer(e.target.value)}
              disabled={Boolean(feedback)}
              placeholder="Escribe la frase en inglés…"
              className="input-field text-center font-semibold"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
            />
          </div>
        )}

        {/* Botón comprobar */}
        {!feedback && exercise.type !== 'speak' && exercise.type !== 'match_pairs' && (
          <button
            type="button"
            disabled={!canCheck}
            onClick={handleCheck}
            className="btn btn-primary w-full"
          >
            <span>Comprobar</span>
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </button>
        )}

        {/* Banner de resultado */}
        {feedback && (
          <div
            aria-live="polite"
            className={`p-4 rounded-xl border space-y-3 ${
              feedback.status === 'correct'
                ? 'bg-[var(--pine-soft)] border-[var(--pine-border)]'
                : feedback.status === 'skipped'
                  ? 'bg-[var(--surface-2)] border-[var(--border-strong)]'
                  : 'bg-[var(--crimson-soft)] border-[var(--crimson-border)]'
            }`}
          >
            <div
              className={`flex items-center gap-2 font-bold text-sm ${
                feedback.status === 'correct'
                  ? 'text-[var(--pine)]'
                  : feedback.status === 'skipped'
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--crimson)]'
              }`}
            >
              {feedback.status === 'correct' ? (
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              ) : feedback.status === 'wrong' ? (
                <XCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              ) : (
                <MicOff className="w-5 h-5 shrink-0" aria-hidden="true" />
              )}
              <span>{feedback.title}</span>
            </div>

            {feedback.detail && (
              <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
                {feedback.detail}
              </p>
            )}

            <button
              type="button"
              onClick={handleContinue}
              aria-keyshortcuts="Enter"
              className="btn btn-dark w-full"
            >
              <span>{hearts === 0 ? 'Continuar' : 'Siguiente (Enter)'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
