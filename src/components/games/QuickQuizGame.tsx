import React, { useState, useEffect, useCallback } from 'react';
import {
  CefrFilter,
  DailyGameResult,
  GameMode,
  MiniGameId,
  PerGameStats,
  QuickQuestion
} from '../../types/dailyGames';
import {
  createSeededRng,
  getDailyChallengeNumber,
  seededShuffle
} from '../../services/dailyGamesStorage';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Flame,
  Infinity as InfinityIcon,
  RotateCcw,
  XCircle
} from 'lucide-react';

interface PreparedQuestion extends QuickQuestion {
  shuffledOptions: string[];
}

interface QuickQuizSavedState {
  answers: { questionId: string; chosen: string; isCorrect: boolean }[];
}

interface QuickQuizGameProps {
  gameId: MiniGameId;
  title: string;
  questionsPool: QuickQuestion[];
  mode: GameMode;
  dateKey: string;
  levelFilter: CefrFilter;
  existingDaily?: DailyGameResult;
  stats: PerGameStats;
  onCompleteDaily: (result: DailyGameResult, xpReward: number, quidsReward: number) => void;
  onInfiniteAnswer: (isCorrect: boolean, currentStreak: number, xpReward: number) => void;
  onSwitchMode: (mode: GameMode) => void;
}

const DAILY_LENGTH = 8;

function prepareDailyDeck(
  gameId: MiniGameId,
  dateKey: string,
  pool: QuickQuestion[]
): PreparedQuestion[] {
  const rng = createSeededRng(`${dateKey}:${gameId}`);
  return seededShuffle(pool, rng)
    .slice(0, Math.min(DAILY_LENGTH, pool.length))
    .map((q) => ({
      ...q,
      shuffledOptions: seededShuffle(q.options, rng)
    }));
}

function prepareInfiniteDeck(
  pool: QuickQuestion[],
  levelFilter: CefrFilter
): PreparedQuestion[] {
  const filtered =
    levelFilter === 'all' ? pool : pool.filter((q) => q.level === levelFilter);
  const source = filtered.length > 0 ? filtered : pool;
  const rng = createSeededRng(`${Date.now()}-${Math.random()}`);
  return seededShuffle(source, rng).map((q) => ({
    ...q,
    shuffledOptions: seededShuffle(q.options, rng)
  }));
}

export const QuickQuizGame: React.FC<QuickQuizGameProps> = ({
  gameId,
  title,
  questionsPool,
  mode,
  dateKey,
  levelFilter,
  existingDaily,
  stats,
  onCompleteDaily,
  onInfiniteAnswer,
  onSwitchMode
}) => {
  const savedAnswers =
    mode === 'daily' && existingDaily?.completed
      ? (existingDaily.savedState as QuickQuizSavedState | undefined)?.answers ?? []
      : [];

  const [deck, setDeck] = useState<PreparedQuestion[]>(() =>
    mode === 'daily'
      ? prepareDailyDeck(gameId, dateKey, questionsPool)
      : prepareInfiniteDeck(questionsPool, levelFilter)
  );
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [history, setHistory] = useState<{ questionId: string; chosen: string; isCorrect: boolean }[]>(
    savedAnswers
  );
  const [finished, setFinished] = useState(mode === 'daily' && Boolean(existingDaily?.completed));
  const [copied, setCopied] = useState(false);
  const [infiniteStreak, setInfiniteStreak] = useState(0);
  const [infiniteCorrect, setInfiniteCorrect] = useState(0);
  const [infiniteTotal, setInfiniteTotal] = useState(0);

  const currentQ = deck[index];

  const handleChoose = useCallback(
    (option: string) => {
      if (finished || selectedOption !== null || !currentQ) return;
      const isCorrect = option === currentQ.answer;
      setSelectedOption(option);

      if (mode === 'daily') {
        setHistory((prev) => [...prev, { questionId: currentQ.id, chosen: option, isCorrect }]);
      } else {
        const nextStreak = isCorrect ? infiniteStreak + 1 : 0;
        setInfiniteStreak(nextStreak);
        setInfiniteTotal((prev) => prev + 1);
        if (isCorrect) setInfiniteCorrect((prev) => prev + 1);
        onInfiniteAnswer(isCorrect, nextStreak, isCorrect ? 6 : 1);
      }
    },
    [finished, selectedOption, currentQ, mode, infiniteStreak, onInfiniteAnswer]
  );

  const handleNext = useCallback(() => {
    if (selectedOption === null || finished) return;

    if (mode === 'daily') {
      if (index + 1 >= deck.length) {
        setFinished(true);
        const correctCount = history.filter((h) => h.isCorrect).length;
        const grid = history.map((h) => (h.isCorrect ? '🟩' : '🟥')).join('');
        const challengeNum = getDailyChallengeNumber(dateKey);
        const result: DailyGameResult = {
          date: dateKey,
          completed: true,
          won: correctCount >= Math.ceil(deck.length * 0.625), // >= 5/8
          score: correctCount,
          maxScore: deck.length,
          shareGrid: grid,
          detailText: `${title} #${challengeNum} · ${correctCount}/${deck.length}`,
          savedState: { answers: history }
        };
        onCompleteDaily(result, correctCount * 5 + 8, correctCount >= 5 ? 2 : 0);
      } else {
        setIndex((prev) => prev + 1);
        setSelectedOption(null);
      }
    } else if (index + 1 >= deck.length) {
      setDeck(prepareInfiniteDeck(questionsPool, levelFilter));
      setIndex(0);
      setSelectedOption(null);
    } else {
      setIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  }, [
    selectedOption,
    finished,
    mode,
    index,
    deck.length,
    history,
    dateKey,
    title,
    onCompleteDaily,
    questionsPool,
    levelFilter
  ]);

  useEffect(() => {
    if (finished) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      const target = e.target;
      if (target instanceof HTMLElement && target.closest('input, textarea, select')) return;

      if (selectedOption === null && currentQ) {
        const num = Number(e.key);
        if (num >= 1 && num <= currentQ.shuffledOptions.length) {
          e.preventDefault();
          handleChoose(currentQ.shuffledOptions[num - 1]);
        }
      } else if (selectedOption !== null && e.key === 'Enter') {
        if (target instanceof HTMLElement && target.closest('button')) return;
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, selectedOption, currentQ, handleChoose, handleNext]);

  const handleCopyShare = async () => {
    const challengeNum = getDailyChallengeNumber(dateKey);
    const correctCount = history.filter((h) => h.isCorrect).length;
    const header =
      existingDaily?.detailText || `${title} #${challengeNum} · ${correctCount}/${deck.length}`;
    const grid =
      existingDaily?.shareGrid || history.map((h) => (h.isCorrect ? '🟩' : '🟥')).join('');
    try {
      await navigator.clipboard.writeText(`${header}\n${grid}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Silencio si el navegador bloquea el portapapeles
    }
  };

  if (finished && mode === 'daily') {
    const correctCount = existingDaily?.score ?? history.filter((h) => h.isCorrect).length;
    const totalCount = existingDaily?.maxScore ?? deck.length;
    const grid = existingDaily?.shareGrid || history.map((h) => (h.isCorrect ? '🟩' : '🟥')).join('');
    const mistakes = history
      .filter((h) => !h.isCorrect)
      .map((h) => ({
        ...h,
        question: questionsPool.find((q) => q.id === h.questionId)
      }))
      .filter((m) => Boolean(m.question));

    return (
      <div className="space-y-4 max-w-xl mx-auto">
        <section className="card p-5 sm:p-6 space-y-4 text-center">
          <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-[var(--ink-muted)] inline-block tabular-nums">
            {title} · Reto #{getDailyChallengeNumber(dateKey)}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] tabular-nums">
            {correctCount}/{totalCount} aciertos
          </h3>
          <p className="text-2xl tracking-wider" aria-label={`Resultado: ${correctCount} de ${totalCount}`}>
            {grid}
          </p>

          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <button type="button" onClick={handleCopyShare} className="btn btn-secondary btn-sm flex-1">
              {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              <span>{copied ? 'Copiado' : 'Copiar resultado'}</span>
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('infinite')}
              className="btn btn-primary btn-sm flex-1"
            >
              <InfinityIcon className="w-4 h-4" aria-hidden="true" />
              <span>Seguir en Infinito</span>
            </button>
          </div>
        </section>

        {mistakes.length > 0 && (
          <section className="card p-4 sm:p-5 space-y-3">
            <h4 className="font-display text-sm font-bold text-[var(--ink)]">
              Repaso rápido de fallos ({mistakes.length})
            </h4>
            <div className="space-y-2">
              {mistakes.map((m) => (
                <div key={m.questionId} className="inset-well p-3 text-xs space-y-1">
                  <p className="font-semibold text-[var(--ink)]">{m.question!.prompt}</p>
                  <p className="text-[var(--crimson)]">Tu respuesta: {m.chosen}</p>
                  <p className="text-[var(--pine)] font-semibold">
                    Correcta: {m.question!.answer}
                  </p>
                  <p className="text-[var(--ink-muted)]">{m.question!.explanationEs}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (!currentQ) return null;

  const isCorrect = selectedOption === currentQ.answer;

  return (
    <div className="space-y-4 max-w-xl mx-auto">
      {/* Estado superior */}
      <div className="flex items-center justify-between gap-2 text-xs font-semibold flex-wrap">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-[var(--ink)] font-mono tabular-nums">
            {mode === 'daily'
              ? `Reto #${getDailyChallengeNumber(dateKey)} · ${index + 1}/${deck.length}`
              : `Infinito · ${infiniteCorrect}/${infiniteTotal}`}
          </span>
          {mode === 'infinite' && (
            <span className="px-2 py-1 rounded-lg bg-[var(--brass-soft)] border border-[var(--brass-border)] text-[var(--brass)] flex items-center gap-1 tabular-nums">
              <Flame className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Racha {infiniteStreak}</span>
            </span>
          )}
          {mode === 'infinite' && (
            <span className="px-2 py-1 rounded-lg bg-[var(--pine-soft)] border border-[var(--pine-border)] text-[var(--pine)] tabular-nums">
              Récord {stats.infiniteBestStreak}
            </span>
          )}
        </div>

        <span className="px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] font-mono">
          {currentQ.level} · {currentQ.tag}
        </span>
      </div>

      {/* Progreso diario */}
      {mode === 'daily' && (
        <div className="grid grid-cols-8 gap-1.5" aria-hidden="true">
          {deck.map((q, idx) => {
            const ans = history[idx];
            return (
              <span
                key={q.id}
                className={`h-2 rounded-full transition-colors ${
                  ans
                    ? ans.isCorrect
                      ? 'bg-[var(--pine)]'
                      : 'bg-[var(--crimson)]'
                    : idx === index
                      ? 'bg-[var(--accent)]'
                      : 'bg-[var(--border)]'
                }`}
              />
            );
          })}
        </div>
      )}

      {/* Tarjeta de pregunta */}
      <section className="card p-5 sm:p-6 space-y-4">
        <div className="inset-well p-4 sm:p-5 text-center space-y-2">
          <span className="text-xs font-medium text-[var(--ink-muted)] block">
            Pista: <strong className="text-[var(--ink)]">{currentQ.cueEs}</strong>
          </span>
          <p className="font-display text-lg sm:text-xl font-bold text-[var(--ink)] leading-snug">
            {currentQ.prompt}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {currentQ.shuffledOptions.map((option, idx) => {
            const isChosen = selectedOption === option;
            const isRight = option === currentQ.answer;
            let stateClasses =
              'bg-[var(--surface)] border-[var(--border-strong)] text-[var(--ink)] hover:bg-[var(--surface-2)]';
            if (selectedOption !== null) {
              if (isRight) {
                stateClasses =
                  'bg-[var(--pine-soft)] border-[var(--pine)] text-[var(--pine)]';
              } else if (isChosen) {
                stateClasses =
                  'bg-[var(--crimson-soft)] border-[var(--crimson)] text-[var(--crimson)]';
              } else {
                stateClasses =
                  'bg-[var(--surface-2)] border-[var(--border)] text-[var(--ink-subtle)] opacity-70';
              }
            }

            return (
              <button
                key={option}
                type="button"
                disabled={selectedOption !== null}
                onClick={() => handleChoose(option)}
                className={`min-h-[50px] px-3.5 py-2.5 rounded-xl border text-left text-sm font-semibold flex items-center gap-2.5 transition-colors ${stateClasses}`}
              >
                <span className="w-6 h-6 rounded-md bg-[var(--surface-2)] border border-[var(--border)] font-mono text-xs font-bold text-[var(--ink-muted)] flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="flex-1 leading-tight">{option}</span>
              </button>
            );
          })}
        </div>

        {selectedOption === null ? (
          <p className="text-[11px] text-center text-[var(--ink-subtle)]">
            Atajo: teclas <kbd className="font-mono font-semibold">1</kbd>–<kbd className="font-mono font-semibold">4</kbd> para elegir rápido.
          </p>
        ) : (
          <div
            aria-live="polite"
            className={`p-4 rounded-xl border space-y-3 ${
              isCorrect
                ? 'bg-[var(--pine-soft)] border-[var(--pine-border)]'
                : 'bg-[var(--crimson-soft)] border-[var(--crimson-border)]'
            }`}
          >
            <div
              className={`flex items-center gap-2 font-bold text-sm ${
                isCorrect ? 'text-[var(--pine)]' : 'text-[var(--crimson)]'
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>¡Exacto!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Era «{currentQ.answer}»</span>
                </>
              )}
            </div>

            <p className="text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
              {currentQ.explanationEs}
            </p>

            <button
              type="button"
              onClick={handleNext}
              aria-keyshortcuts="Enter"
              className="btn btn-dark btn-sm w-full"
            >
              {mode === 'daily' && index + 1 >= deck.length ? (
                <span>Ver resultado diario (Enter)</span>
              ) : mode === 'infinite' ? (
                <>
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Siguiente (Enter)</span>
                </>
              ) : (
                <span>Siguiente (Enter)</span>
              )}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
