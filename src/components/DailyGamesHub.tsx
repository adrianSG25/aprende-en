import React, { useState, useEffect, useCallback } from 'react';
import { GameProgress } from '../types/streetGame';
import {
  CefrFilter,
  DailyGameResult,
  DailyGamesStore,
  GameMode,
  MiniGameId,
  MiniGameMeta
} from '../types/dailyGames';
import {
  GRAMMAR_SPRINT_ITEMS,
  MINI_GAMES_META,
  PHRASAL_FLASH_ITEMS,
  TRAP_CHOICE_ITEMS
} from '../data/dailyGamesData';
import {
  ALL_MINI_GAME_IDS,
  claimDailyFullBonus,
  formatCountdown,
  getDailyChallengeNumber,
  getLocalDateKey,
  getMsUntilMidnight,
  getTodayCompletedCount,
  loadDailyGamesStore,
  recordDailyGameCompletion,
  recordInfiniteProgress,
  saveDailyInProgressState
} from '../services/dailyGamesStorage';
import { WordleGame } from './games/WordleGame';
import { ConnectionsGame } from './games/ConnectionsGame';
import { QuickQuizGame } from './games/QuickQuizGame';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Flame,
  Grid2x2,
  Infinity as InfinityIcon,
  Layers,
  PenLine,
  ShieldAlert,
  Sparkles,
  Trophy,
  Zap
} from 'lucide-react';

interface DailyGamesHubProps {
  progress: GameProgress;
  onUpdateProgress: (updated: GameProgress) => void;
  onStoreChange?: (store: DailyGamesStore) => void;
}

function getGameIcon(id: MiniGameId): React.ComponentType<{ className?: string }> {
  switch (id) {
    case 'wordle':
      return Grid2x2;
    case 'connections':
      return Layers;
    case 'phrasal':
      return Zap;
    case 'traps':
      return ShieldAlert;
    case 'grammar':
      return PenLine;
  }
}

function getAccentBadgeClasses(tone: MiniGameMeta['accentTone']): string {
  switch (tone) {
    case 'pine':
      return 'bg-[var(--pine-soft)] text-[var(--pine)] border-[var(--pine-border)]';
    case 'accent':
      return 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)]';
    case 'brass':
      return 'bg-[var(--brass-soft)] text-[var(--brass)] border-[var(--brass-border)]';
    case 'crimson':
      return 'bg-[var(--crimson-soft)] text-[var(--crimson)] border-[var(--crimson-border)]';
    default:
      return 'bg-[var(--surface-2)] text-[var(--ink)] border-[var(--border-strong)]';
  }
}

function formatReadableDate(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'short'
  });
}

export const DailyGamesHub: React.FC<DailyGamesHubProps> = ({
  progress,
  onUpdateProgress,
  onStoreChange
}) => {
  const [store, setStore] = useState<DailyGamesStore>(() => loadDailyGamesStore());
  const [dateKey, setDateKey] = useState<string>(() => getLocalDateKey());
  const [msLeft, setMsLeft] = useState<number>(() => getMsUntilMidnight());
  const [activeGame, setActiveGame] = useState<MiniGameId | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>('daily');
  const [levelFilter, setLevelFilter] = useState<CefrFilter>('all');
  const [bonusToast, setBonusToast] = useState(false);

  const progressRef = React.useRef(progress);
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  // Cuenta atrás y detección de cambio de día en hora local
  useEffect(() => {
    const timer = window.setInterval(() => {
      const nextDate = getLocalDateKey();
      setDateKey((prev) => (prev !== nextDate ? nextDate : prev));
      setMsLeft(getMsUntilMidnight());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const syncStore = useCallback(
    (next: DailyGamesStore) => {
      setStore(next);
      onStoreChange?.(next);
    },
    [onStoreChange]
  );

  const awardProgress = useCallback(
    (xpDelta: number, quidsDelta = 0) => {
      if (xpDelta <= 0 && quidsDelta <= 0) return;
      const cur = progressRef.current;
      const updated: GameProgress = {
        ...cur,
        xp: cur.xp + xpDelta,
        quids: cur.quids + quidsDelta,
        lastActiveDate: getLocalDateKey()
      };
      progressRef.current = updated;
      onUpdateProgress(updated);
    },
    [onUpdateProgress]
  );

  const handleCompleteDaily = useCallback(
    (gameId: MiniGameId, result: DailyGameResult, xpReward: number, quidsReward: number) => {
      const { store: updatedStore, newlyCompleted, allFiveCompletedToday } =
        recordDailyGameCompletion(gameId, result);
      syncStore(updatedStore);
      if (newlyCompleted) {
        let totalXp = xpReward;
        let totalQuids = quidsReward;
        if (allFiveCompletedToday) {
          const bonus = claimDailyFullBonus(result.date);
          syncStore(bonus.store);
          if (bonus.claimed) {
            totalXp += 50;
            totalQuids += 5;
            setBonusToast(true);
            setTimeout(() => setBonusToast(false), 5000);
          }
        }
        awardProgress(totalXp, totalQuids);
      }
    },
    [syncStore, awardProgress]
  );

  const handleSaveDailyProgress = useCallback(
    (gameId: MiniGameId, savedState: unknown) => {
      const updatedStore = saveDailyInProgressState(gameId, dateKey, savedState);
      syncStore(updatedStore);
    },
    [dateKey, syncStore]
  );

  const handleInfiniteEvent = useCallback(
    (gameId: MiniGameId, _isSuccess: boolean, currentStreak: number, xpReward: number) => {
      const updatedStore = recordInfiniteProgress(gameId, currentStreak, 1);
      syncStore(updatedStore);
      awardProgress(xpReward, 0);
    },
    [syncStore, awardProgress]
  );

  const openGame = (id: MiniGameId, mode: GameMode) => {
    setActiveGame(id);
    setGameMode(mode);
  };

  const todayCompleted = getTodayCompletedCount(store, dateKey);
  const challengeNumber = getDailyChallengeNumber(dateKey);
  const todayDayResults = store.dailyResults[dateKey] ?? {};

  // ---- Vista de juego activo ----
  if (activeGame) {
    const meta = MINI_GAMES_META.find((m) => m.id === activeGame)!;
    const existingDaily = todayDayResults[activeGame];
    const gameStats = store.stats[activeGame];

    return (
      <div className="space-y-4 max-w-3xl mx-auto">
        <div className="card p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setActiveGame(null)}
              className="btn btn-secondary btn-sm shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Juegos</span>
            </button>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-bold text-[var(--ink)] truncate leading-tight">
                {meta.title}
              </h2>
              <p className="text-[11px] text-[var(--ink-muted)] truncate">{meta.ruleSummary}</p>
            </div>
          </div>

          <div className="segmented shrink-0 sm:w-[220px]">
            <button
              type="button"
              onClick={() => setGameMode('daily')}
              className={`segmented-item text-xs ${
                gameMode === 'daily' ? 'segmented-item-active' : ''
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Diario</span>
            </button>
            <button
              type="button"
              onClick={() => setGameMode('infinite')}
              className={`segmented-item text-xs ${
                gameMode === 'infinite' ? 'segmented-item-active' : ''
              }`}
            >
              <InfinityIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Infinito</span>
            </button>
          </div>
        </div>

        {/* Selector de nivel para Modo Infinito */}
        {gameMode === 'infinite' && (
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold">
            <span className="text-[var(--ink-muted)] mr-1">Nivel:</span>
            {([
              { id: 'all', label: 'B1 + B2' },
              { id: 'B1', label: 'Solo B1' },
              { id: 'B2', label: 'Solo B2' }
            ] as { id: CefrFilter; label: string }[]).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLevelFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg border transition-colors ${
                  levelFilter === opt.id
                    ? 'bg-[var(--ink)] text-white border-[var(--ink)]'
                    : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {activeGame === 'wordle' && (
          <WordleGame
            key={`wordle-${gameMode}-${dateKey}-${gameMode === 'infinite' ? levelFilter : 'daily'}`}
            mode={gameMode}
            dateKey={dateKey}
            levelFilter={levelFilter}
            existingDaily={existingDaily}
            stats={gameStats}
            onCompleteDaily={(res, xp, quids) => handleCompleteDaily('wordle', res, xp, quids)}
            onSaveDailyProgress={(state) => handleSaveDailyProgress('wordle', state)}
            onInfiniteRoundEnd={(won, streak, xp) => handleInfiniteEvent('wordle', won, streak, xp)}
            onSwitchMode={setGameMode}
          />
        )}

        {activeGame === 'connections' && (
          <ConnectionsGame
            key={`connections-${gameMode}-${dateKey}-${gameMode === 'infinite' ? levelFilter : 'daily'}`}
            mode={gameMode}
            dateKey={dateKey}
            levelFilter={levelFilter}
            existingDaily={existingDaily}
            stats={gameStats}
            onCompleteDaily={(res, xp, quids) => handleCompleteDaily('connections', res, xp, quids)}
            onInfiniteRoundEnd={(won, streak, xp) =>
              handleInfiniteEvent('connections', won, streak, xp)
            }
            onSwitchMode={setGameMode}
          />
        )}

        {activeGame === 'phrasal' && (
          <QuickQuizGame
            key={`phrasal-${gameMode}-${dateKey}-${gameMode === 'infinite' ? levelFilter : 'daily'}`}
            gameId="phrasal"
            title="Phrasal Flash"
            questionsPool={PHRASAL_FLASH_ITEMS}
            mode={gameMode}
            dateKey={dateKey}
            levelFilter={levelFilter}
            existingDaily={existingDaily}
            stats={gameStats}
            onCompleteDaily={(res, xp, quids) => handleCompleteDaily('phrasal', res, xp, quids)}
            onInfiniteAnswer={(ok, streak, xp) => handleInfiniteEvent('phrasal', ok, streak, xp)}
            onSwitchMode={setGameMode}
          />
        )}

        {activeGame === 'traps' && (
          <QuickQuizGame
            key={`traps-${gameMode}-${dateKey}-${gameMode === 'infinite' ? levelFilter : 'daily'}`}
            gameId="traps"
            title="Trampa o Acierto"
            questionsPool={TRAP_CHOICE_ITEMS}
            mode={gameMode}
            dateKey={dateKey}
            levelFilter={levelFilter}
            existingDaily={existingDaily}
            stats={gameStats}
            onCompleteDaily={(res, xp, quids) => handleCompleteDaily('traps', res, xp, quids)}
            onInfiniteAnswer={(ok, streak, xp) => handleInfiniteEvent('traps', ok, streak, xp)}
            onSwitchMode={setGameMode}
          />
        )}

        {activeGame === 'grammar' && (
          <QuickQuizGame
            key={`grammar-${gameMode}-${dateKey}-${gameMode === 'infinite' ? levelFilter : 'daily'}`}
            gameId="grammar"
            title="Hueco Exprés"
            questionsPool={GRAMMAR_SPRINT_ITEMS}
            mode={gameMode}
            dateKey={dateKey}
            levelFilter={levelFilter}
            existingDaily={existingDaily}
            stats={gameStats}
            onCompleteDaily={(res, xp, quids) => handleCompleteDaily('grammar', res, xp, quids)}
            onInfiniteAnswer={(ok, streak, xp) => handleInfiniteEvent('grammar', ok, streak, xp)}
            onSwitchMode={setGameMode}
          />
        )}
      </div>
    );
  }

  // ---- Vista Hub (portada de Juegos diarios) ----
  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Cabecera diaria estilo Jueguecillos */}
      <section className="card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] tabular-nums">
                Reto #{challengeNumber}
              </span>
              <span className="text-xs font-medium text-[var(--ink-muted)] capitalize">
                {formatReadableDate(dateKey)}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] tracking-[-0.02em]">
              Juegos diarios B1–B2
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              Cinco retos cortos que cambian cada día para fijar vocabulario, phrasal verbs y gramática sin pesadez.
            </p>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] text-xs font-mono font-semibold text-[var(--ink)] tabular-nums">
              <Clock className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
              <span>Próximo: {formatCountdown(msLeft)}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brass)] tabular-nums">
              <Flame className="w-4 h-4" aria-hidden="true" />
              <span>
                Racha global: {store.globalDailyStreak}{' '}
                {store.globalDailyStreak === 1 ? 'día' : 'días'}
              </span>
            </div>
          </div>
        </div>

        {/* Barra de progreso diaria 5/5 */}
        <div className="inset-well p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-bold text-[var(--ink)] tabular-nums">
              {todayCompleted}/{ALL_MINI_GAME_IDS.length} hoy
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {ALL_MINI_GAME_IDS.map((id) => {
                const done = Boolean(todayDayResults[id]?.completed);
                return (
                  <span
                    key={id}
                    className={`w-6 h-2.5 rounded-full transition-colors ${
                      done ? 'bg-[var(--pine)]' : 'bg-[var(--border-strong)]'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <span className="text-xs font-medium text-[var(--ink-muted)]">
            {todayCompleted === ALL_MINI_GAME_IDS.length
              ? '¡Pleno diario completado (+50 XP, +5 Quids)!'
              : 'Completa los 5 retos de hoy para ganar +50 XP y +5 Quids extra.'}
          </span>
        </div>

        {(bonusToast || todayCompleted === ALL_MINI_GAME_IDS.length) && (
          <div className="p-3 rounded-xl bg-[var(--pine-soft)] border border-[var(--pine-border)] text-xs font-semibold text-[var(--pine)] flex items-center gap-2">
            <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {bonusToast
                ? '¡5/5 completados! Has recibido +50 XP y +5 Quids de bonus diario.'
                : 'Hoy ya completaste todos los retos. Sigue practicando en Modo Infinito.'}
            </span>
          </div>
        )}
      </section>

      {/* Filtro de nivel por defecto para Modo Infinito */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <span className="text-xs font-semibold text-[var(--ink-muted)]">
          Dificultad para el Modo Infinito:
        </span>
        <div className="segmented sm:w-[320px]">
          {([
            { id: 'all', label: 'Todos (B1+B2)' },
            { id: 'B1', label: 'Nivel B1' },
            { id: 'B2', label: 'Nivel B2' }
          ] as { id: CefrFilter; label: string }[]).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setLevelFilter(opt.id)}
              className={`segmented-item text-xs ${
                levelFilter === opt.id ? 'segmented-item-active' : ''
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rejilla de 5 juegos */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {MINI_GAMES_META.map((game) => {
          const Icon = getGameIcon(game.id);
          const dailyResult = todayDayResults[game.id];
          const isDoneToday = Boolean(dailyResult?.completed);
          const gameStats = store.stats[game.id];

          return (
            <article
              key={game.id}
              className={`card p-5 flex flex-col justify-between gap-4 ${
                game.id === 'grammar' ? 'md:col-span-2' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${getAccentBadgeClasses(game.accentTone)}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-[var(--ink)] leading-tight truncate">
                        {game.title}
                      </h3>
                      <span className="text-xs font-medium text-[var(--ink-muted)] block truncate">
                        {game.shortSubtitle} · {game.dailyTargetLabel}
                      </span>
                    </div>
                  </div>

                  {isDoneToday ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--pine-soft)] border border-[var(--pine-border)] text-[var(--pine)] text-[11px] font-semibold shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Hecho</span>
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-md bg-[var(--surface-2)] border border-[var(--border)] text-[var(--ink-muted)] text-[11px] font-semibold shrink-0">
                      Pendiente
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  {game.description}
                </p>

                <div className="flex items-center gap-3 text-[11px] font-semibold text-[var(--ink-subtle)] tabular-nums flex-wrap">
                  <span className="inline-flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-[var(--brass)]" aria-hidden="true" />
                    Racha diaria: {gameStats.dailyStreak}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                    Récord infinito: {gameStats.infiniteBestStreak}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => openGame(game.id, 'daily')}
                  className={`btn btn-sm flex-1 ${isDoneToday ? 'btn-secondary' : 'btn-primary'}`}
                >
                  <CalendarDays className="w-4 h-4" aria-hidden="true" />
                  <span>{isDoneToday ? 'Ver resultado' : 'Reto diario'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => openGame(game.id, 'infinite')}
                  className="btn btn-dark btn-sm flex-1"
                >
                  <InfinityIcon className="w-4 h-4" aria-hidden="true" />
                  <span>Infinito</span>
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
