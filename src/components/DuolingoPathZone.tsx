import React, { useState, useCallback, useRef, useEffect } from 'react';
import { GameProgress } from '../types/streetGame';
import { DuolingoProgressStore, DuolingoUnit } from '../types/duolingo';
import {
  ALL_DUOLINGO_LESSON_IDS,
  DUOLINGO_UNITS,
  getLessonWithUnit,
  getNextLessonId
} from '../data/duolingoCurriculum';
import {
  isLessonUnlocked,
  loadDuolingoStore,
  recordDuolingoLessonComplete,
  toggleDuolingoFreeAccess
} from '../services/duolingoStorage';
import { DuolingoLessonRunner } from './duolingo/DuolingoLessonRunner';
import {
  CheckCircle2,
  GraduationCap,
  Lock,
  LockOpen,
  Play,
  Sparkles,
  Trophy
} from 'lucide-react';

interface DuolingoPathZoneProps {
  progress: GameProgress;
  onUpdateProgress: (updated: GameProgress) => void;
}

function getUnitAccentClasses(tone: DuolingoUnit['accentTone']): string {
  switch (tone) {
    case 'pine':
      return 'bg-[var(--pine)] text-white border-[var(--pine)]';
    case 'accent':
      return 'bg-[var(--accent)] text-white border-[var(--accent)]';
    case 'brass':
      return 'bg-[var(--brass)] text-white border-[var(--brass)]';
    default:
      return 'bg-[var(--crimson)] text-white border-[var(--crimson)]';
  }
}

export const DuolingoPathZone: React.FC<DuolingoPathZoneProps> = ({
  progress,
  onUpdateProgress
}) => {
  const [store, setStore] = useState<DuolingoProgressStore>(() => loadDuolingoStore());
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const progressRef = useRef(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  const handleFinishLesson = useCallback(
    (lessonId: string, accuracy: number, xpEarned: number, quidsEarned: number) => {
      const updatedStore = recordDuolingoLessonComplete(lessonId, accuracy);
      setStore(updatedStore);
      const cur = progressRef.current;
      const updatedProgress: GameProgress = {
        ...cur,
        xp: cur.xp + xpEarned,
        quids: cur.quids + quidsEarned
      };
      progressRef.current = updatedProgress;
      onUpdateProgress(updatedProgress);
    },
    [onUpdateProgress]
  );

  const handleToggleFreeAccess = () => {
    setStore(toggleDuolingoFreeAccess());
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (activeLessonId) {
    const found = getLessonWithUnit(activeLessonId);
    if (found) {
      const nextId = getNextLessonId(activeLessonId);
      return (
        <DuolingoLessonRunner
          key={activeLessonId}
          lesson={found.lesson}
          unitTitle={`Unidad ${found.unit.number}: ${found.unit.title}`}
          onFinish={(acc, xp, quids) => handleFinishLesson(activeLessonId, acc, xp, quids)}
          hasNextLesson={Boolean(nextId)}
          onNextLesson={nextId ? () => setActiveLessonId(nextId) : undefined}
          onExit={() => setActiveLessonId(null)}
        />
      );
    }
  }

  const totalLessons = ALL_DUOLINGO_LESSON_IDS.length;
  const completedCount = store.completedLessonIds.length;
  const overallPct = Math.round((completedCount / Math.max(1, totalLessons)) * 100);
  const nextPendingLessonId =
    ALL_DUOLINGO_LESSON_IDS.find((id) => !store.completedLessonIds.includes(id)) ??
    ALL_DUOLINGO_LESSON_IDS[0];

  const b1Units = DUOLINGO_UNITS.filter((u) => u.section === 'B1');
  const b2Units = DUOLINGO_UNITS.filter((u) => u.section === 'B2');

  const renderSection = (label: string, subtitle: string, sectionId: string, units: DuolingoUnit[]) => (
    <section id={sectionId} className="space-y-5 scroll-mt-24">
      <div className="flex items-end justify-between gap-3 border-b border-[var(--border)] pb-2.5">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)]">{label}</h3>
          <p className="text-xs text-[var(--ink-muted)]">{subtitle}</p>
        </div>
        <span className="text-xs font-mono font-semibold text-[var(--ink-muted)] tabular-nums">
          {units.flatMap((u) => u.lessons).filter((l) => store.completedLessonIds.includes(l.id)).length}
          /{units.flatMap((u) => u.lessons).length} lecciones
        </span>
      </div>

      <div className="space-y-6">
        {units.map((unit) => {
          const unitDone = unit.lessons.filter((l) =>
            store.completedLessonIds.includes(l.id)
          ).length;

          return (
            <div key={unit.id} className="space-y-3">
              {/* Banner de unidad */}
              <div
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${getUnitAccentClasses(unit.accentTone)}`}
              >
                <div className="space-y-0.5 min-w-0">
                  <span className="text-[11px] font-mono font-semibold uppercase opacity-85 block">
                    Unidad {unit.number} · Nivel {unit.section}
                  </span>
                  <h4 className="font-display text-lg sm:text-xl font-bold leading-tight">
                    {unit.title}
                  </h4>
                  <p className="text-xs opacity-90">{unit.description}</p>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-white/15 text-xs font-mono font-bold tabular-nums shrink-0 self-start sm:self-center">
                  {unitDone}/{unit.lessons.length}
                </div>
              </div>

              {/* Camino de 4 lecciones en zigzag suave */}
              <div className="space-y-2.5 max-w-xl mx-auto py-1">
                {unit.lessons.map((lesson, idx) => {
                  const isDone = store.completedLessonIds.includes(lesson.id);
                  const isUnlocked = isLessonUnlocked(
                    lesson.id,
                    ALL_DUOLINGO_LESSON_IDS,
                    store
                  );
                  const isNext = lesson.id === nextPendingLessonId && isUnlocked;
                  const bestAcc = store.lessonBestAccuracy[lesson.id];
                  const offsetClass =
                    idx % 4 === 1
                      ? 'sm:translate-x-5'
                      : idx % 4 === 3
                        ? 'sm:-translate-x-5'
                        : '';

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      disabled={!isUnlocked}
                      onClick={() => setActiveLessonId(lesson.id)}
                      className={`w-full card p-4 flex items-center justify-between gap-3 text-left transition-all ${offsetClass} ${
                        !isUnlocked
                          ? 'opacity-55 bg-[var(--surface-2)] cursor-not-allowed'
                          : isDone
                            ? 'border-[var(--pine-border)] hover:border-[var(--pine)]'
                            : isNext
                              ? 'border-2 border-[var(--accent)] bg-[var(--accent-soft)]/50'
                              : 'hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                            isDone
                              ? 'bg-[var(--pine)] border-[var(--pine)] text-white'
                              : isNext
                                ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                                : isUnlocked
                                  ? 'bg-[var(--surface-2)] border-[var(--border-strong)] text-[var(--ink)]'
                                  : 'bg-[var(--surface-3)] border-[var(--border)] text-[var(--ink-subtle)]'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                          ) : isUnlocked ? (
                            <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                          ) : (
                            <Lock className="w-4 h-4" aria-hidden="true" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <strong className="font-display text-sm sm:text-base font-bold text-[var(--ink)] block truncate">
                            {unit.number}.{lesson.number} · {lesson.title}
                          </strong>
                          <span className="text-xs text-[var(--ink-muted)] block truncate">
                            {lesson.subtitle} · {lesson.exercises.length} ejercicios
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        {isDone ? (
                          <span className="text-xs font-mono font-bold text-[var(--pine)] tabular-nums">
                            {bestAcc ?? 100}%
                          </span>
                        ) : isNext ? (
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--accent)] text-white text-[11px] font-bold">
                            Empezar
                          </span>
                        ) : isUnlocked ? (
                          <span className="text-xs font-mono font-semibold text-[var(--ink-muted)] tabular-nums">
                            +{lesson.xpReward} XP
                          </span>
                        ) : (
                          <span className="text-[11px] font-semibold text-[var(--ink-subtle)]">
                            Bloqueada
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Cabecera */}
      <section className="card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-[var(--pine-soft)] border border-[var(--pine-border)] text-[var(--pine)] inline-flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                <span>B1 → B2</span>
              </span>
              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-[var(--surface-2)] border border-[var(--border)] text-[var(--ink-muted)] tabular-nums">
                {completedCount}/{totalLessons} lecciones ({overallPct}%)
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[var(--ink)] tracking-[-0.02em]">
              Modo Duolingo
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              Camino guiado desde B1 hasta B2 mezclando tarjetas, hablar por micro, escucha, parejas y traducción escrita.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveLessonId(nextPendingLessonId)}
            className="btn btn-primary shrink-0"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>{completedCount === 0 ? 'Empezar B1' : 'Continuar'}</span>
          </button>
        </div>

        {/* Barra global */}
        <div className="h-3 rounded-full bg-[var(--surface-2)] border border-[var(--border)] overflow-hidden">
          <div
            className="h-full bg-[var(--pine)] rounded-full transition-all duration-300"
            style={{ width: `${Math.max(completedCount > 0 ? 3 : 0, overallPct)}%` }}
          />
        </div>

        {/* Controles rápidos */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => scrollToSection('duo-section-b1')}
              className="btn btn-secondary btn-sm"
            >
              Ir a B1
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('duo-section-b2')}
              className="btn btn-secondary btn-sm"
            >
              Ir a B2
            </button>
          </div>

          <button
            type="button"
            onClick={handleToggleFreeAccess}
            className={`px-3 py-2 rounded-lg border font-semibold inline-flex items-center gap-1.5 transition-colors ${
              store.freeAccess
                ? 'bg-[var(--brass-soft)] border-[var(--brass-border)] text-[var(--brass)]'
                : 'bg-[var(--surface-2)] border-[var(--border)] text-[var(--ink-muted)]'
            }`}
          >
            {store.freeAccess ? (
              <LockOpen className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>Acceso libre: {store.freeAccess ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {completedCount === totalLessons && (
          <div className="p-3 rounded-xl bg-[var(--pine-soft)] border border-[var(--pine-border)] text-xs font-semibold text-[var(--pine)] flex items-center gap-2">
            <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>¡Has completado todo el camino B1 → B2!</span>
          </div>
        )}
      </section>

      {renderSection(
        'Sección 1 · Nivel B1',
        'Bases sólidas para hablar y escribir con soltura en situaciones reales',
        'duo-section-b1',
        b1Units
      )}

      {renderSection(
        'Sección 2 · Nivel B2',
        'Condicionales complejos, phrasal verbs de 3 partes, causativo e inversión',
        'duo-section-b2',
        b2Units
      )}
    </div>
  );
};
