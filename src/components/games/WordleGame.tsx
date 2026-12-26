import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  CefrFilter,
  DailyGameResult,
  GameMode,
  PerGameStats,
  WordleEntry
} from '../../types/dailyGames';
import { WORDLE_B1_B2_WORDS } from '../../data/dailyGamesData';
import {
  createSeededRng,
  getDailyChallengeNumber
} from '../../services/dailyGamesStorage';
import {
  ArrowRight,
  Check,
  Copy,
  Delete,
  Flame,
  Infinity as InfinityIcon,
  Lightbulb,
  RotateCcw
} from 'lucide-react';

type LetterState = 'correct' | 'present' | 'absent';

interface WordleSavedState {
  targetWord: string;
  guesses: string[];
}

interface WordleGameProps {
  mode: GameMode;
  dateKey: string;
  levelFilter: CefrFilter;
  existingDaily?: DailyGameResult;
  stats: PerGameStats;
  onCompleteDaily: (result: DailyGameResult, xpReward: number, quidsReward: number) => void;
  onSaveDailyProgress: (savedState: WordleSavedState) => void;
  onInfiniteRoundEnd: (won: boolean, currentStreak: number, xpReward: number) => void;
  onSwitchMode: (mode: GameMode) => void;
}

const MAX_ATTEMPTS = 6;
const WORD_LENGTH = 5;

const KEYBOARD_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['ENTER', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'BACK']
];

function evaluateGuess(guess: string, target: string): LetterState[] {
  const result: LetterState[] = Array(WORD_LENGTH).fill('absent');
  const remaining: Record<string, number> = {};

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === target[i]) {
      result[i] = 'correct';
    } else {
      remaining[target[i]] = (remaining[target[i]] ?? 0) + 1;
    }
  }

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === 'correct') continue;
    const ch = guess[i];
    if ((remaining[ch] ?? 0) > 0) {
      result[i] = 'present';
      remaining[ch] -= 1;
    }
  }

  return result;
}

function buildShareGrid(guesses: string[], target: string): string {
  return guesses
    .map((g) =>
      evaluateGuess(g, target)
        .map((st) => (st === 'correct' ? '🟩' : st === 'present' ? '🟨' : '⬜'))
        .join('')
    )
    .join('\n');
}

function pickDailyWord(dateKey: string): WordleEntry {
  const rng = createSeededRng(`${dateKey}:wordle`);
  const idx = Math.floor(rng() * WORDLE_B1_B2_WORDS.length);
  return WORDLE_B1_B2_WORDS[idx];
}

function filterWordPool(levelFilter: CefrFilter): WordleEntry[] {
  if (levelFilter === 'all') return WORDLE_B1_B2_WORDS;
  const filtered = WORDLE_B1_B2_WORDS.filter((w) => w.level === levelFilter);
  return filtered.length > 0 ? filtered : WORDLE_B1_B2_WORDS;
}

function pickRandomWord(pool: WordleEntry[], usedWords: Set<string>): WordleEntry {
  const candidates = pool.filter((w) => !usedWords.has(w.word));
  const source = candidates.length > 0 ? candidates : pool;
  return source[Math.floor(Math.random() * source.length)];
}

function getTileClasses(state: LetterState | 'empty' | 'typing'): string {
  switch (state) {
    case 'correct':
      return 'bg-[var(--pine)] border-[var(--pine)] text-white';
    case 'present':
      return 'bg-[var(--brass)] border-[var(--brass)] text-white';
    case 'absent':
      return 'bg-[var(--ink-muted)] border-[var(--ink-muted)] text-white';
    case 'typing':
      return 'bg-[var(--surface)] border-[var(--ink)] text-[var(--ink)]';
    default:
      return 'bg-[var(--surface)] border-[var(--border-strong)] text-[var(--ink)]';
  }
}

function getKeyClasses(state?: LetterState): string {
  switch (state) {
    case 'correct':
      return 'bg-[var(--pine)] border-[var(--pine)] text-white';
    case 'present':
      return 'bg-[var(--brass)] border-[var(--brass)] text-white';
    case 'absent':
      return 'bg-[var(--surface-3)] border-[var(--border)] text-[var(--ink-subtle)]';
    default:
      return 'bg-[var(--surface)] border-[var(--border-strong)] text-[var(--ink)] hover:bg-[var(--surface-2)]';
  }
}

function readSavedWordle(existingDaily?: DailyGameResult): string[] {
  const state = existingDaily?.savedState as WordleSavedState | undefined;
  if (!state || !Array.isArray(state.guesses)) return [];
  return state.guesses.filter((g) => typeof g === 'string' && g.length === WORD_LENGTH);
}

export const WordleGame: React.FC<WordleGameProps> = ({
  mode,
  dateKey,
  levelFilter,
  existingDaily,
  stats,
  onCompleteDaily,
  onSaveDailyProgress,
  onInfiniteRoundEnd,
  onSwitchMode
}) => {
  const dailyEntry = pickDailyWord(dateKey);
  const usedInfiniteRef = useRef<Set<string>>(new Set());

  const [entry, setEntry] = useState<WordleEntry>(() => {
    if (mode === 'daily') return dailyEntry;
    const pool = filterWordPool(levelFilter);
    return pool[Math.floor(Math.random() * pool.length)];
  });
  const [guesses, setGuesses] = useState<string[]>(() =>
    mode === 'daily' ? readSavedWordle(existingDaily) : []
  );
  const [currentGuess, setCurrentGuess] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [infiniteStreak, setInfiniteStreak] = useState(0);

  const startNextInfinite = useCallback(
    (targetFilter: CefrFilter) => {
      const pool = filterWordPool(targetFilter);
      usedInfiniteRef.current.add(entry.word);
      if (usedInfiniteRef.current.size >= pool.length) {
        usedInfiniteRef.current.clear();
        usedInfiniteRef.current.add(entry.word);
      }
      const next = pickRandomWord(pool, usedInfiniteRef.current);
      usedInfiniteRef.current.add(next.word);
      setEntry(next);
      setGuesses([]);
      setCurrentGuess('');
      setShowHint(false);
      setStatusMsg(null);
      setCopied(false);
    },
    [entry.word]
  );

  const won = guesses.includes(entry.word);
  const lost = !won && guesses.length >= MAX_ATTEMPTS;
  const finished = won || lost || (mode === 'daily' && Boolean(existingDaily?.completed));

  const keyStates: Record<string, LetterState> = {};
  for (const guess of guesses) {
    const evals = evaluateGuess(guess, entry.word);
    for (let i = 0; i < WORD_LENGTH; i++) {
      const ch = guess[i];
      const next = evals[i];
      const current = keyStates[ch];
      if (next === 'correct' || (next === 'present' && current !== 'correct') || !current) {
        keyStates[ch] = next;
      }
    }
  }

  const submitGuess = useCallback(() => {
    if (finished) return;
    if (currentGuess.length !== WORD_LENGTH) {
      setStatusMsg('Necesitas escribir exactamente 5 letras.');
      return;
    }

    const cleanGuess = currentGuess.toLowerCase();
    const nextGuesses = [...guesses, cleanGuess];
    setGuesses(nextGuesses);
    setCurrentGuess('');
    setStatusMsg(null);

    const didWin = cleanGuess === entry.word;
    const didLose = !didWin && nextGuesses.length >= MAX_ATTEMPTS;

    if (mode === 'daily') {
      if (didWin || didLose) {
        const score = didWin ? Math.max(1, MAX_ATTEMPTS + 1 - nextGuesses.length) : 0;
        const grid = buildShareGrid(nextGuesses, entry.word);
        const challengeNum = getDailyChallengeNumber(dateKey);
        const result: DailyGameResult = {
          date: dateKey,
          completed: true,
          won: didWin,
          score: didWin ? nextGuesses.length : 0,
          maxScore: MAX_ATTEMPTS,
          shareGrid: grid,
          detailText: `Wordle EN #${challengeNum} · ${didWin ? `${nextGuesses.length}/${MAX_ATTEMPTS}` : `X/${MAX_ATTEMPTS}`}`,
          savedState: { targetWord: entry.word, guesses: nextGuesses }
        };
        const xpReward = didWin ? 15 + score * 4 : 5;
        onCompleteDaily(result, xpReward, didWin ? 2 : 0);
      } else {
        onSaveDailyProgress({ targetWord: entry.word, guesses: nextGuesses });
      }
    } else if (didWin || didLose) {
      const nextStreak = didWin ? infiniteStreak + 1 : 0;
      setInfiniteStreak(nextStreak);
      onInfiniteRoundEnd(didWin, nextStreak, didWin ? 15 : 2);
    }
  }, [
    finished,
    currentGuess,
    guesses,
    entry.word,
    mode,
    dateKey,
    infiniteStreak,
    onCompleteDaily,
    onSaveDailyProgress,
    onInfiniteRoundEnd
  ]);

  const handleKeyInput = useCallback(
    (key: string) => {
      if (finished) {
        if (key === 'ENTER' && mode === 'infinite') {
          startNextInfinite(levelFilter);
        }
        return;
      }

      if (key === 'ENTER') {
        submitGuess();
      } else if (key === 'BACK') {
        setCurrentGuess((prev) => prev.slice(0, -1));
        setStatusMsg(null);
      } else if (/^[a-z]$/i.test(key) && currentGuess.length < WORD_LENGTH) {
        setCurrentGuess((prev) => prev + key.toLowerCase());
        setStatusMsg(null);
      }
    },
    [finished, mode, levelFilter, startNextInfinite, submitGuess, currentGuess.length]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      const target = e.target;
      if (target instanceof HTMLElement && target.closest('input, textarea, select')) return;

      if (e.key === 'Enter') {
        if (target instanceof HTMLElement && target.closest('button')) return;
        e.preventDefault();
        handleKeyInput('ENTER');
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleKeyInput('BACK');
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        handleKeyInput(e.key);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyInput]);

  const handleCopyShare = async () => {
    const challengeNum = getDailyChallengeNumber(dateKey);
    const grid = existingDaily?.shareGrid || buildShareGrid(guesses, entry.word);
    const header =
      existingDaily?.detailText ||
      `Wordle EN #${challengeNum} · ${won ? `${guesses.length}/${MAX_ATTEMPTS}` : `X/${MAX_ATTEMPTS}`}`;
    const text = `${header} (${entry.level})\n${grid}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatusMsg('No se pudo copiar automáticamente al portapapeles.');
    }
  };

  return (
    <div className="space-y-4 max-w-lg mx-auto">
      {/* Barra compacta de estado */}
      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-[var(--ink)] font-mono tabular-nums">
            {mode === 'daily'
              ? `Reto #${getDailyChallengeNumber(dateKey)}`
              : `Infinito · Racha ${infiniteStreak}`}
          </span>
          {mode === 'infinite' && (
            <span className="px-2 py-1 rounded-lg bg-[var(--pine-soft)] border border-[var(--pine-border)] text-[var(--pine)] tabular-nums">
              Récord: {stats.infiniteBestStreak}
            </span>
          )}
          {mode === 'daily' && stats.dailyStreak > 0 && (
            <span className="px-2 py-1 rounded-lg bg-[var(--brass-soft)] border border-[var(--brass-border)] text-[var(--brass)] flex items-center gap-1 tabular-nums">
              <Flame className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{stats.dailyStreak}d</span>
            </span>
          )}
        </div>

        <span className="px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] font-mono">
          {finished || mode === 'infinite' ? entry.level : 'B1–B2'}
        </span>
      </div>

      {/* Tablero 6x5 */}
      <section className="card p-4 sm:p-5 space-y-4">
        <div className="text-center space-y-1">
          <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
            Adivina la palabra inglesa de <strong className="text-[var(--ink)]">5 letras</strong> en 6 intentos.
          </p>
          {!finished && (
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="text-xs font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1.5"
            >
              <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showHint ? 'Ocultar pista' : 'Ver pista en español'}</span>
            </button>
          )}
          {showHint && !finished && (
            <div className="inset-well px-3 py-2 text-xs text-[var(--ink)] font-medium mt-1">
              Pista: {entry.hint}
            </div>
          )}
        </div>

        <div
          className="grid gap-1.5 mx-auto w-fit"
          aria-label="Tablero de Wordle en inglés"
        >
          {Array.from({ length: MAX_ATTEMPTS }).map((_, rowIdx) => {
            const guess = guesses[rowIdx];
            const isCurrentRow = rowIdx === guesses.length && !finished;
            const rowEvals = guess ? evaluateGuess(guess, entry.word) : null;

            return (
              <div key={rowIdx} className="grid grid-cols-5 gap-1.5">
                {Array.from({ length: WORD_LENGTH }).map((__, colIdx) => {
                  let letter = '';
                  let tileState: LetterState | 'empty' | 'typing' = 'empty';
                  if (guess && rowEvals) {
                    letter = guess[colIdx];
                    tileState = rowEvals[colIdx];
                  } else if (isCurrentRow && currentGuess[colIdx]) {
                    letter = currentGuess[colIdx];
                    tileState = 'typing';
                  }

                  return (
                    <div
                      key={colIdx}
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl border-2 font-display text-xl sm:text-2xl font-bold uppercase flex items-center justify-center select-none transition-colors ${getTileClasses(tileState)}`}
                    >
                      {letter}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {statusMsg && (
          <p aria-live="polite" className="text-center text-xs font-semibold text-[var(--crimson)]">
            {statusMsg}
          </p>
        )}

        {/* Resultado al acabar */}
        {finished && (
          <div
            aria-live="polite"
            className={`p-4 rounded-xl border space-y-3 ${
              won
                ? 'bg-[var(--pine-soft)] border-[var(--pine-border)]'
                : 'bg-[var(--crimson-soft)] border-[var(--crimson-border)]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <p
                  className={`text-sm font-bold ${
                    won ? 'text-[var(--pine)]' : 'text-[var(--crimson)]'
                  }`}
                >
                  {won
                    ? `¡Acertada en ${guesses.length}/${MAX_ATTEMPTS}!`
                    : 'Se agotaron los intentos'}
                </p>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                  Palabra: <strong className="font-mono uppercase text-[var(--ink)]">{entry.word}</strong> ·{' '}
                  <span className="font-semibold text-[var(--ink)]">{entry.es}</span> ({entry.level})
                </p>
              </div>
            </div>

            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-3 text-xs space-y-0.5">
              <p className="font-medium text-[var(--ink)]">“{entry.exampleEn}”</p>
              <p className="text-[var(--ink-muted)] italic">{entry.exampleEs}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              {mode === 'daily' ? (
                <>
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
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => startNextInfinite(levelFilter)}
                  aria-keyshortcuts="Enter"
                  className="btn btn-dark btn-sm w-full"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Siguiente palabra (Enter)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Teclado en pantalla */}
      {!finished && (
        <section className="card p-2.5 sm:p-3 space-y-1.5" aria-label="Teclado virtual">
          {KEYBOARD_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="flex justify-center gap-1 sm:gap-1.5">
              {row.map((key) => {
                const isAction = key === 'ENTER' || key === 'BACK';
                const state = isAction ? undefined : keyStates[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleKeyInput(key)}
                    aria-label={key === 'BACK' ? 'Borrar letra' : key === 'ENTER' ? 'Comprobar palabra' : key.toUpperCase()}
                    className={`min-h-[44px] rounded-lg border font-mono text-xs sm:text-sm font-bold uppercase transition-colors flex items-center justify-center ${
                      isAction
                        ? 'px-2.5 sm:px-3.5 bg-[var(--tarmac)] border-[var(--tarmac)] text-white hover:bg-[#232a36]'
                        : `flex-1 max-w-[40px] ${getKeyClasses(state)}`
                    }`}
                  >
                    {key === 'BACK' ? (
                      <Delete className="w-4 h-4" aria-hidden="true" />
                    ) : key === 'ENTER' ? (
                      'OK'
                    ) : (
                      key
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </section>
      )}
    </div>
  );
};
