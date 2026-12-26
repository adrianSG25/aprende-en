import React, { useState } from 'react';
import { GameProgress } from '../types/streetGame';
import { DailyGamesStore } from '../types/dailyGames';
import { MINI_GAMES_META } from '../data/dailyGamesData';
import { DEFAULT_GAME_PROGRESS } from '../services/storageService';
import {
  ALL_MINI_GAME_IDS,
  getLocalDateKey,
  getTodayCompletedCount,
  loadDailyGamesStore,
  resetDailyGamesStore
} from '../services/dailyGamesStorage';
import { NativeDialog } from './NativeDialog';
import {
  Award,
  Sparkles,
  Coins,
  CheckCircle2,
  RotateCcw,
  Crown,
  Flame,
  Gamepad2,
  AlertTriangle,
  Infinity as InfinityIcon
} from 'lucide-react';

interface StreetProfileProps {
  progress: GameProgress;
  dailyGamesStore?: DailyGamesStore;
  onUpdateProgress: (updated: GameProgress) => void;
  onResetDailyGames?: () => void;
}

const XP_RANKS = [
  { minXp: 0, code: 'B1', title: 'Visitante B1' },
  { minXp: 150, code: 'B1', title: 'Viajero B1' },
  { minXp: 400, code: 'B1+', title: 'Habitual B1+' },
  { minXp: 800, code: 'B2', title: 'Residente B2' },
  { minXp: 1400, code: 'B2+', title: 'Veterano B2+' },
  { minXp: 2200, code: 'B2+', title: 'Dominio B2+' }
];

function getRankForXp(xp: number) {
  let current = XP_RANKS[0];
  for (const rank of XP_RANKS) {
    if (xp >= rank.minXp) current = rank;
  }
  return current;
}

export const StreetProfile: React.FC<StreetProfileProps> = ({
  progress,
  dailyGamesStore,
  onUpdateProgress,
  onResetDailyGames
}) => {
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  const store = dailyGamesStore ?? loadDailyGamesStore();
  const todayKey = getLocalDateKey();
  const todayCompleted = getTodayCompletedCount(store, todayKey);
  const totalGames = ALL_MINI_GAME_IDS.length;
  const currentRank = getRankForXp(progress.xp);

  const handleReset = () => {
    resetDailyGamesStore();
    onUpdateProgress(DEFAULT_GAME_PROGRESS);
    onResetDailyGames?.();
    setShowConfirmReset(false);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Tarjeta de Pasaporte */}
      <section className="rounded-2xl bg-[#0D213F] text-white p-5 sm:p-6 border border-[#243B61] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#163059] border border-amber-300/40 flex flex-col items-center justify-center shrink-0">
            <Crown className="w-6 h-6 text-amber-300" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold text-amber-200 mt-0.5 tabular-nums">
              {currentRank.code}
            </span>
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <span className="text-xs font-medium text-amber-200 block">
              Pasaporte · Juegos B1–B2
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Rango: {currentRank.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
              <span>
                Racha global: {store.globalDailyStreak}{' '}
                {store.globalDailyStreak === 1 ? 'día' : 'días'} (récord:{' '}
                {store.bestGlobalDailyStreak})
              </span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-white/10">
          <div className="rounded-xl bg-white/5 px-3 py-2.5">
            <div className="text-[11px] text-slate-300 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-300" aria-hidden="true" />
              <span>Experiencia</span>
            </div>
            <div className="font-display text-lg font-bold text-white tabular-nums mt-0.5">
              {progress.xp} XP
            </div>
          </div>

          <div className="rounded-xl bg-white/5 px-3 py-2.5">
            <div className="text-[11px] text-slate-300 flex items-center gap-1">
              <Coins className="w-3 h-3 text-emerald-300" aria-hidden="true" />
              <span>Cartera</span>
            </div>
            <div className="font-display text-lg font-bold text-white tabular-nums mt-0.5">
              {progress.quids} Quids
            </div>
          </div>

          <div className="rounded-xl bg-white/5 px-3 py-2.5">
            <div className="text-[11px] text-slate-300 flex items-center gap-1">
              <Gamepad2 className="w-3 h-3 text-sky-300" aria-hidden="true" />
              <span>Retos hoy</span>
            </div>
            <div className="font-display text-lg font-bold text-white tabular-nums mt-0.5">
              {todayCompleted}/{totalGames}
            </div>
          </div>
        </div>
      </section>

      {/* Estadísticas por juego */}
      <section className="card p-5 sm:p-6 space-y-4">
        <h3 className="font-display font-bold text-base sm:text-lg text-[var(--ink)] flex items-center gap-2">
          <Award className="w-4 h-4 text-[var(--brass)]" aria-hidden="true" />
          <span>Estadísticas de Juegos diarios</span>
        </h3>

        <div className="space-y-2.5">
          {MINI_GAMES_META.map((game) => {
            const gs = store.stats[game.id];
            const doneToday = Boolean(store.dailyResults[todayKey]?.[game.id]?.completed);

            return (
              <div
                key={game.id}
                className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <strong className="text-sm text-[var(--ink)] font-semibold truncate">
                      {game.title}
                    </strong>
                    {doneToday && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[var(--pine-soft)] text-[var(--pine)] border border-[var(--pine-border)]">
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        <span>Hoy</span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">{game.shortSubtitle}</p>
                </div>

                <div className="flex items-center gap-3 text-xs font-semibold tabular-nums shrink-0 flex-wrap">
                  <span className="px-2.5 py-1 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)]">
                    Diarios: {gs.dailyWon}/{gs.dailyPlayed}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[var(--brass-soft)] border border-[var(--brass-border)] text-[var(--brass)] inline-flex items-center gap-1">
                    <Flame className="w-3 h-3" aria-hidden="true" />
                    Racha: {gs.dailyStreak} (máx {gs.bestDailyStreak})
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] inline-flex items-center gap-1">
                    <InfinityIcon className="w-3 h-3" aria-hidden="true" />
                    Récord: {gs.infiniteBestStreak}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reinicio con confirmación modal nativa */}
      <section className="card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <h3 className="font-display font-bold text-sm sm:text-base text-[var(--ink)]">
            Reiniciar progreso y rachas
          </h3>
          <p className="text-xs text-[var(--ink-muted)]">
            Vuelve a 0 XP, 5 Quids y borra las rachas e historial de los Juegos diarios.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowConfirmReset(true)}
          className="btn btn-danger-outline btn-sm shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reiniciar progreso</span>
        </button>
      </section>

      <NativeDialog
        open={showConfirmReset}
        onClose={() => setShowConfirmReset(false)}
        labelledBy="reset-dialog-title"
        lightDismiss={true}
      >
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--crimson-soft)] border border-[var(--crimson-border)] text-[var(--crimson)] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3
                id="reset-dialog-title"
                className="font-display font-bold text-lg text-[var(--ink)]"
              >
                ¿Reiniciar todo el progreso?
              </h3>
              <p className="text-sm text-[var(--ink-muted)]">
                Se borrarán tus XP, Quids acumulados y las rachas e historial de los juegos diarios. Esta acción no se puede deshacer.
              </p>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={() => setShowConfirmReset(false)}
              className="btn btn-secondary"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="btn bg-[var(--crimson)] hover:bg-[var(--crimson-hover)] text-white"
            >
              Sí, reiniciar progreso
            </button>
          </div>
        </div>
      </NativeDialog>
    </div>
  );
};
