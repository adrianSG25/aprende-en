import React, { useState, useEffect, useCallback } from 'react';
import {
  CefrFilter,
  ConnectionsGroup,
  DailyGameResult,
  GameMode,
  PerGameStats
} from '../../types/dailyGames';
import { buildConnectionsPuzzle } from '../../data/dailyGamesData';
import {
  createSeededRng,
  getDailyChallengeNumber,
  seededShuffle
} from '../../services/dailyGamesStorage';
import {
  ArrowRight,
  Check,
  Copy,
  Flame,
  Infinity as InfinityIcon,
  RotateCcw,
  Shuffle
} from 'lucide-react';

interface ConnectionsSavedState {
  solvedIds: string[];
  attemptEmojis: string[];
  mistakes: number;
  won: boolean;
}

interface ConnectionsGameProps {
  mode: GameMode;
  dateKey: string;
  levelFilter: CefrFilter;
  existingDaily?: DailyGameResult;
  stats: PerGameStats;
  onCompleteDaily: (result: DailyGameResult, xpReward: number, quidsReward: number) => void;
  onInfiniteRoundEnd: (won: boolean, currentStreak: number, xpReward: number) => void;
  onSwitchMode: (mode: GameMode) => void;
}

const MAX_MISTAKES = 4;

const DIFFICULTY_STYLES: Record<1 | 2 | 3 | 4, { bg: string; border: string; text: string; emoji: string }> = {
  1: {
    bg: 'bg-[var(--pine-soft)]',
    border: 'border-[var(--pine-border)]',
    text: 'text-[var(--pine)]',
    emoji: '🟩'
  },
  2: {
    bg: 'bg-[var(--accent-soft)]',
    border: 'border-[var(--accent-border)]',
    text: 'text-[var(--accent)]',
    emoji: '🟦'
  },
  3: {
    bg: 'bg-[var(--brass-soft)]',
    border: 'border-[var(--brass-border)]',
    text: 'text-[var(--brass)]',
    emoji: '🟨'
  },
  4: {
    bg: 'bg-[var(--crimson-soft)]',
    border: 'border-[var(--crimson-border)]',
    text: 'text-[var(--crimson)]',
    emoji: '🟥'
  }
};

function getDailyBoard(dateKey: string): { groups: ConnectionsGroup[]; tiles: string[] } {
  const rng = createSeededRng(`${dateKey}:connections`);
  const groups = buildConnectionsPuzzle(rng, 'all');
  const tiles = seededShuffle(
    groups.flatMap((g) => g.items),
    rng
  );
  return { groups, tiles };
}

function getInfiniteBoard(levelFilter: CefrFilter): { groups: ConnectionsGroup[]; tiles: string[] } {
  const seed = `${Date.now()}-${Math.random()}`;
  const rng = createSeededRng(seed);
  const groups = buildConnectionsPuzzle(rng, levelFilter);
  const tiles = seededShuffle(
    groups.flatMap((g) => g.items),
    rng
  );
  return { groups, tiles };
}

export const ConnectionsGame: React.FC<ConnectionsGameProps> = ({
  mode,
  dateKey,
  levelFilter,
  existingDaily,
  stats,
  onCompleteDaily,
  onInfiniteRoundEnd,
  onSwitchMode
}) => {
  const [initialBoard] = useState<{ groups: ConnectionsGroup[]; tiles: string[] }>(() =>
    mode === 'daily' ? getDailyBoard(dateKey) : getInfiniteBoard(levelFilter)
  );
  const savedDaily =
    mode === 'daily' && existingDaily?.completed
      ? (existingDaily.savedState as ConnectionsSavedState | undefined)
      : undefined;

  const [groups, setGroups] = useState<ConnectionsGroup[]>(initialBoard.groups);
  const [remainingTiles, setRemainingTiles] = useState<string[]>(() =>
    savedDaily ? [] : initialBoard.tiles
  );
  const [selected, setSelected] = useState<string[]>([]);
  const [solvedGroups, setSolvedGroups] = useState<ConnectionsGroup[]>(() =>
    savedDaily
      ? initialBoard.groups.filter((g) => savedDaily.solvedIds.includes(g.id))
      : []
  );
  const [mistakes, setMistakes] = useState<number>(() => savedDaily?.mistakes ?? 0);
  const [attemptEmojis, setAttemptEmojis] = useState<string[]>(() => savedDaily?.attemptEmojis ?? []);
  const [triedCombos, setTriedCombos] = useState<Set<string>>(() => new Set());
  const [notice, setNotice] = useState<string | null>(null);
  const [finished, setFinished] = useState<boolean>(() => Boolean(savedDaily));
  const [won, setWon] = useState<boolean>(() => Boolean(savedDaily?.won));
  const [copied, setCopied] = useState(false);
  const [infiniteStreak, setInfiniteStreak] = useState(0);

  const loadNewInfinite = useCallback((filter: CefrFilter) => {
    const board = getInfiniteBoard(filter);
    setGroups(board.groups);
    setRemainingTiles(board.tiles);
    setSelected([]);
    setSolvedGroups([]);
    setMistakes(0);
    setAttemptEmojis([]);
    setTriedCombos(new Set());
    setNotice(null);
    setFinished(false);
    setWon(false);
    setCopied(false);
  }, []);

  const toggleTile = (item: string) => {
    if (finished) return;
    setNotice(null);
    setSelected((prev) => {
      if (prev.includes(item)) return prev.filter((x) => x !== item);
      if (prev.length >= 4) return prev;
      return [...prev, item];
    });
  };

  const handleShuffle = () => {
    const rng = createSeededRng(`${Date.now()}-${Math.random()}`);
    setRemainingTiles((prev) => seededShuffle(prev, rng));
  };

  const handleSubmit = useCallback(() => {
    if (finished || selected.length !== 4) return;

    const comboKey = [...selected].sort().join('|');
    if (triedCombos.has(comboKey)) {
      setNotice('Ya probaste esa combinación exacta.');
      return;
    }

    const nextTried = new Set(triedCombos);
    nextTried.add(comboKey);
    setTriedCombos(nextTried);

    const rowEmoji = selected
      .map((item) => {
        const grp = groups.find((g) => g.items.includes(item));
        return grp ? DIFFICULTY_STYLES[grp.difficulty].emoji : '⬜';
      })
      .join('');
    const nextEmojis = [...attemptEmojis, rowEmoji];
    setAttemptEmojis(nextEmojis);

    const matchedGroup = groups.find(
      (g) =>
        !solvedGroups.some((s) => s.id === g.id) &&
        g.items.every((item) => selected.includes(item))
    );

    if (matchedGroup) {
      const nextSolved = [...solvedGroups, matchedGroup];
      const nextRemaining = remainingTiles.filter((item) => !matchedGroup.items.includes(item));
      setSolvedGroups(nextSolved);
      setRemainingTiles(nextRemaining);
      setSelected([]);
      setNotice(null);

      if (nextSolved.length === 4) {
        setFinished(true);
        setWon(true);
        if (mode === 'daily') {
          const challengeNum = getDailyChallengeNumber(dateKey);
          const result: DailyGameResult = {
            date: dateKey,
            completed: true,
            won: true,
            score: MAX_MISTAKES - mistakes,
            maxScore: MAX_MISTAKES,
            shareGrid: nextEmojis.join('\n'),
            detailText: `Conexiones EN #${challengeNum} · ${nextSolved.length}/4 (${mistakes} fallos)`,
            savedState: {
              solvedIds: nextSolved.map((g) => g.id),
              attemptEmojis: nextEmojis,
              mistakes,
              won: true
            }
          };
          onCompleteDaily(result, 25 + (MAX_MISTAKES - mistakes) * 5, 2);
        } else {
          const nextStreak = infiniteStreak + 1;
          setInfiniteStreak(nextStreak);
          onInfiniteRoundEnd(true, nextStreak, 20);
        }
      }
      return;
    }

    // Comprobar si 3 de 4 son del mismo grupo
    const maxSameGroup = Math.max(
      ...groups
        .filter((g) => !solvedGroups.some((s) => s.id === g.id))
        .map((g) => g.items.filter((item) => selected.includes(item)).length)
    );

    const nextMistakes = mistakes + 1;
    setMistakes(nextMistakes);
    setSelected([]);

    if (nextMistakes >= MAX_MISTAKES) {
      setFinished(true);
      setWon(false);
      setRemainingTiles([]);
      setNotice('Sin vidas restantes. Aquí tienes las 4 conexiones:');
      if (mode === 'daily') {
        const challengeNum = getDailyChallengeNumber(dateKey);
        const result: DailyGameResult = {
          date: dateKey,
          completed: true,
          won: false,
          score: solvedGroups.length,
          maxScore: 4,
          shareGrid: nextEmojis.join('\n'),
          detailText: `Conexiones EN #${challengeNum} · ${solvedGroups.length}/4`,
          savedState: {
            solvedIds: solvedGroups.map((g) => g.id),
            attemptEmojis: nextEmojis,
            mistakes: nextMistakes,
            won: false
          }
        };
        onCompleteDaily(result, 5 + solvedGroups.length * 4, 0);
      } else {
        setInfiniteStreak(0);
        onInfiniteRoundEnd(false, 0, solvedGroups.length * 3);
      }
    } else if (maxSameGroup === 3) {
      setNotice('¡Casi! 3 de 4 pertenecen al mismo grupo.');
    } else {
      setNotice('No encajan. Prueba otra combinación.');
    }
  }, [
    finished,
    selected,
    triedCombos,
    groups,
    attemptEmojis,
    solvedGroups,
    remainingTiles,
    mistakes,
    mode,
    dateKey,
    infiniteStreak,
    onCompleteDaily,
    onInfiniteRoundEnd
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.repeat || e.isComposing) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      const target = e.target;
      if (target instanceof HTMLElement && target.closest('button, input, textarea, select')) return;

      if (finished && mode === 'infinite') {
        e.preventDefault();
        loadNewInfinite(levelFilter);
      } else if (!finished && selected.length === 4) {
        e.preventDefault();
        handleSubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, mode, levelFilter, selected.length, loadNewInfinite, handleSubmit]);

  const handleCopyShare = async () => {
    const challengeNum = getDailyChallengeNumber(dateKey);
    const header =
      existingDaily?.detailText ||
      `Conexiones EN #${challengeNum} · ${solvedGroups.length}/4`;
    const grid = existingDaily?.shareGrid || attemptEmojis.join('\n');
    try {
      await navigator.clipboard.writeText(`${header}\n${grid}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setNotice('No se pudo copiar al portapapeles.');
    }
  };

  const groupsToShow = finished ? groups : solvedGroups;

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      {/* Cabecera de estado */}
      <div className="flex items-center justify-between gap-2 text-xs font-semibold flex-wrap">
        <div className="flex items-center gap-2">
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

        <div className="flex items-center gap-2">
          <span className="text-[var(--ink-muted)]">Vidas:</span>
          <div className="flex gap-1.5" aria-label={`${MAX_MISTAKES - mistakes} vidas restantes`}>
            {Array.from({ length: MAX_MISTAKES }).map((_, idx) => (
              <span
                key={idx}
                className={`w-3 h-3 rounded-full border transition-colors ${
                  idx < MAX_MISTAKES - mistakes
                    ? 'bg-[var(--ink)] border-[var(--ink)]'
                    : 'bg-[var(--surface-2)] border-[var(--border-strong)]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <section className="card p-4 sm:p-5 space-y-4">
        <p className="text-xs sm:text-sm text-[var(--ink-muted)] text-center">
          Forma <strong className="text-[var(--ink)]">4 grupos de 4 términos</strong> que compartan un patrón de inglés.
        </p>

        {/* Grupos resueltos (o todos al terminar) */}
        {groupsToShow.length > 0 && (
          <div className="space-y-2">
            {groupsToShow.map((group) => {
              const style = DIFFICULTY_STYLES[group.difficulty];
              const wasSolved = solvedGroups.some((s) => s.id === group.id);
              return (
                <div
                  key={group.id}
                  className={`rounded-xl border p-3.5 text-center space-y-1 ${style.bg} ${style.border}`}
                >
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    <strong className={`text-xs sm:text-sm font-bold ${style.text}`}>
                      {group.title}
                    </strong>
                    <span className="text-[11px] font-mono font-semibold text-[var(--ink-muted)]">
                      {group.level}{!wasSolved && finished ? ' · No resuelto' : ''}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[var(--ink)]">
                    {group.items.join(' · ')}
                  </p>
                  <p className="text-[11px] text-[var(--ink-muted)]">{group.explanationEs}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Rejilla de fichas restantes */}
        {!finished && remainingTiles.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {remainingTiles.map((item) => {
              const isSelected = selected.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleTile(item)}
                  aria-pressed={isSelected}
                  className={`min-h-[56px] px-2.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold text-center leading-tight transition-colors select-none ${
                    isSelected
                      ? 'bg-[var(--tarmac)] border-[var(--tarmac)] text-white'
                      : 'bg-[var(--surface-2)] border-[var(--border)] text-[var(--ink)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        )}

        {notice && (
          <p
            aria-live="polite"
            className="text-center text-xs font-semibold px-3 py-2 rounded-lg bg-[var(--brass-soft)] border border-[var(--brass-border)] text-[var(--brass)]"
          >
            {notice}
          </p>
        )}

        {/* Controles activos */}
        {!finished ? (
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button type="button" onClick={handleShuffle} className="btn btn-secondary btn-sm">
              <Shuffle className="w-4 h-4" aria-hidden="true" />
              <span>Mezclar</span>
            </button>
            <button
              type="button"
              onClick={() => setSelected([])}
              disabled={selected.length === 0}
              className="btn btn-secondary btn-sm"
            >
              <span>Limpiar</span>
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={selected.length !== 4}
              aria-keyshortcuts="Enter"
              className="btn btn-primary btn-sm tabular-nums"
            >
              <span>Comprobar ({selected.length}/4)</span>
            </button>
          </div>
        ) : (
          <div className="pt-2 space-y-3">
            <p className="text-center text-sm font-bold text-[var(--ink)]">
              {won ? '¡Tablero completado!' : 'Reto terminado'}
            </p>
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
                  onClick={() => loadNewInfinite(levelFilter)}
                  aria-keyshortcuts="Enter"
                  className="btn btn-dark btn-sm w-full"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Nuevo tablero (Enter)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
