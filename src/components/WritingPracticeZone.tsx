import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { GameProgress } from '../types/streetGame';
import {
  SPELLING_CATEGORIES,
  SPELLING_TRAP_ITEMS,
  SpellingCategory,
  SpellingTrapItem,
  WRITING_QUESTION_CATEGORIES,
  WRITING_QUESTIONS,
  WritingQuestion,
  WritingQuestionCategory
} from '../data/writingPracticeData';
import {
  countWords,
  diffWordLetters,
  LocalSpellingIssue,
  scanLocalSpelling
} from '../utils/spellingChecker';
import {
  deleteWritingEntry,
  loadSpellingVault,
  loadWritingEntries,
  PersonalSpellingMistake,
  recordSpellingCorrect,
  recordSpellingMistake,
  SavedWritingEntry,
  saveWritingEntry
} from '../services/writingPracticeStorage';
import {
  AIWritingSpellingResult,
  evaluateWritingAndSpellingWithAI,
  getAIConfig
} from '../services/aiService';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Keyboard,
  Lightbulb,
  PenLine,
  RefreshCw,
  Save,
  Settings,
  Shuffle,
  Sparkles,
  SpellCheck,
  Trash2,
  Volume2,
  XCircle
} from 'lucide-react';

interface WritingPracticeZoneProps {
  progress: GameProgress;
  onUpdateProgress: (updated: GameProgress) => void;
  onOpenSettings: () => void;
}

type WritingTab = 'prompts' | 'spelling';
type QuestionFilter = 'all' | WritingQuestionCategory;
type TrapFilter = 'all' | 'mistakes' | SpellingCategory;

interface DictationTarget {
  key: string;
  word: string;
  es: string;
  pron: string;
  sentenceEn: string;
  ruleEs: string;
  level: 'B1' | 'B2';
  fromVault: boolean;
}

function shuffleArray<T>(items: T[], avoidFirst?: (item: T) => boolean): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (avoidFirst && copy.length > 1 && avoidFirst(copy[0])) {
    const swapIdx = 1 + Math.floor(Math.random() * (copy.length - 1));
    [copy[0], copy[swapIdx]] = [copy[swapIdx], copy[0]];
  }
  return copy;
}

function getQuestionsByFilter(filter: QuestionFilter): WritingQuestion[] {
  if (filter === 'all') return WRITING_QUESTIONS;
  return WRITING_QUESTIONS.filter((q) => q.category === filter);
}

function getTrapsByFilter(filter: TrapFilter): SpellingTrapItem[] {
  if (filter === 'all' || filter === 'mistakes') return SPELLING_TRAP_ITEMS;
  return SPELLING_TRAP_ITEMS.filter((item) => item.category === filter);
}

function buildDictationTargets(
  filter: TrapFilter,
  vault: PersonalSpellingMistake[]
): DictationTarget[] {
  if (filter === 'mistakes') {
    const active = vault.filter((m) => !m.mastered);
    return active.map((m) => {
      const known = SPELLING_TRAP_ITEMS.find(
        (t) => t.word.toLowerCase() === m.word.toLowerCase()
      );
      return {
        key: `vault-${m.word.toLowerCase()}`,
        word: m.word,
        es: known?.es ?? `antes escribiste «${m.lastWrong}»`,
        pron: known?.pron ?? '',
        sentenceEn: known?.sentenceEn ?? 'Escribe correctamente esta palabra que fallaste antes.',
        ruleEs: m.ruleEs || known?.ruleEs || 'Revisa letra a letra el orden correcto.',
        level: known?.level ?? 'B1',
        fromVault: true
      };
    });
  }

  return getTrapsByFilter(filter).map((item) => ({
    key: item.id,
    word: item.word,
    es: item.es,
    pron: item.pron,
    sentenceEn: item.sentenceEn,
    ruleEs: item.ruleEs,
    level: item.level,
    fromVault: false
  }));
}

function renderHighlightedText(text: string, issues: LocalSpellingIssue[]): React.ReactNode {
  if (issues.length === 0) return text;
  const sorted = [...issues].sort((a, b) => a.index - b.index);
  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  for (const issue of sorted) {
    if (issue.index < cursor) continue;
    if (issue.index > cursor) {
      nodes.push(text.slice(cursor, issue.index));
    }
    const cls =
      issue.severity === 'spelling'
        ? 'bg-[var(--crimson-soft)] text-[var(--crimson)] border-b-2 border-[var(--crimson)] px-0.5 rounded-sm font-semibold'
        : 'bg-[var(--brass-soft)] text-[var(--brass)] border-b-2 border-[var(--brass)] px-0.5 rounded-sm font-semibold';
    nodes.push(
      <mark key={`${issue.index}-${issue.wrong}`} className={cls} title={`→ ${issue.right}`}>
        {text.slice(issue.index, issue.index + issue.length)}
      </mark>
    );
    cursor = issue.index + issue.length;
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }
  return nodes;
}

export const WritingPracticeZone: React.FC<WritingPracticeZoneProps> = ({
  progress,
  onUpdateProgress,
  onOpenSettings
}) => {
  const [activeTab, setActiveTab] = useState<WritingTab>('prompts');
  const [savedEntries, setSavedEntries] = useState<SavedWritingEntry[]>(() =>
    loadWritingEntries()
  );
  const [spellingVault, setSpellingVault] = useState<PersonalSpellingMistake[]>(() =>
    loadSpellingVault()
  );

  // ---- Estado Pestaña 1: Preguntas ----
  const [questionFilter, setQuestionFilter] = useState<QuestionFilter>('all');
  const [questionDeck, setQuestionDeck] = useState<WritingQuestion[]>(WRITING_QUESTIONS);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [userText, setUserText] = useState('');
  const [browserSpellCheck, setBrowserSpellCheck] = useState(false);
  const [showIdeas, setShowIdeas] = useState(false);
  const [showWords, setShowWords] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [showSavedList, setShowSavedList] = useState(false);
  const [checkedSnapshot, setCheckedSnapshot] = useState<string | null>(null);
  const [localIssues, setLocalIssues] = useState<LocalSpellingIssue[]>([]);
  const [aiResult, setAiResult] = useState<AIWritingSpellingResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [needsApiKey, setNeedsApiKey] = useState(false);
  const [rewardedForQuestion, setRewardedForQuestion] = useState<Record<string, boolean>>({});
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  // ---- Estado Pestaña 2: ¿Cómo se escribe? (escritura directa, doble Enter) ----
  const [dictFilter, setDictFilter] = useState<TrapFilter>('all');
  const [dictDeck, setDictDeck] = useState<DictationTarget[]>(() =>
    buildDictationTargets('all', [])
  );
  const [dictIdx, setDictIdx] = useState(0);
  const [dictInput, setDictInput] = useState('');
  const [dictAnswered, setDictAnswered] = useState(false);
  const [dictCorrect, setDictCorrect] = useState(false);
  const [dictShowPron, setDictShowPron] = useState(false);
  const [dictStreak, setDictStreak] = useState(0);

  const dictInputRef = useRef<HTMLInputElement>(null);
  const shouldFocusDictRef = useRef(false);
  const progressRef = useRef(progress);
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  const activeMistakes = useMemo(
    () => spellingVault.filter((m) => !m.mastered),
    [spellingVault]
  );

  const awardXp = useCallback(
    (xpDelta: number, quidsDelta = 0) => {
      if (xpDelta <= 0 && quidsDelta <= 0) return;
      const updated: GameProgress = {
        ...progressRef.current,
        xp: progressRef.current.xp + xpDelta,
        quids: progressRef.current.quids + quidsDelta
      };
      progressRef.current = updated;
      onUpdateProgress(updated);
    },
    [onUpdateProgress]
  );

  const currentQuestion = questionDeck[questionIdx % (questionDeck.length || 1)];
  const currentDictTarget = dictDeck[dictIdx % (dictDeck.length || 1)];
  const wordCount = countWords(userText);

  const resetPromptFeedback = () => {
    setCheckedSnapshot(null);
    setLocalIssues([]);
    setAiResult(null);
    setAiError(null);
    setNeedsApiKey(false);
    setSaveFeedback(null);
  };

  const handleSelectQuestionFilter = (filter: QuestionFilter) => {
    setQuestionFilter(filter);
    const pool = getQuestionsByFilter(filter);
    const shuffled = shuffleArray(pool);
    setQuestionDeck(shuffled);
    setQuestionIdx(0);
    setUserText('');
    setShowIdeas(false);
    setShowWords(false);
    setShowModel(false);
    resetPromptFeedback();
  };

  const handleNextQuestion = () => {
    const pool = getQuestionsByFilter(questionFilter);
    if (questionIdx + 1 >= questionDeck.length) {
      const nextDeck = shuffleArray(pool, (q) => q.id === currentQuestion?.id);
      setQuestionDeck(nextDeck);
      setQuestionIdx(0);
    } else {
      setQuestionIdx((prev) => prev + 1);
    }
    setUserText('');
    setShowIdeas(false);
    setShowWords(false);
    setShowModel(false);
    resetPromptFeedback();
  };

  const handleCheckLocalSpelling = () => {
    if (!userText.trim()) return;
    const issues = scanLocalSpelling(userText);
    setLocalIssues(issues);
    setCheckedSnapshot(userText);
    setSaveFeedback(null);

    const spellingOnly = issues.filter((i) => i.severity === 'spelling' && i.right.length > 1);
    if (spellingOnly.length > 0) {
      let latest = spellingVault;
      const seen = new Set<string>();
      for (const issue of spellingOnly) {
        const key = issue.right.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        latest = recordSpellingMistake(issue.wrong, issue.right, issue.ruleEs);
      }
      setSpellingVault(latest);
    }

    if (wordCount >= 15 && currentQuestion && !rewardedForQuestion[currentQuestion.id]) {
      setRewardedForQuestion((prev) => ({ ...prev, [currentQuestion.id]: true }));
      awardXp(10, 1);
    }
  };

  const handleCheckWithAI = async () => {
    if (!userText.trim() || !currentQuestion) return;
    const cfg = getAIConfig();
    if (!cfg.apiKey.trim()) {
      setNeedsApiKey(true);
      setAiError(
        'Configura tu clave API en Ajustes IA para corregir también gramática y vocabulario.'
      );
      return;
    }

    setNeedsApiKey(false);
    setAiError(null);
    setAiLoading(true);

    // Corregir también en local primero
    const localFound = scanLocalSpelling(userText);
    setLocalIssues(localFound);
    setCheckedSnapshot(userText);

    try {
      const result = await evaluateWritingAndSpellingWithAI(
        userText,
        currentQuestion.questionEn,
        currentQuestion.level
      );
      setAiResult(result);

      let latest = loadSpellingVault();
      const seen = new Set<string>();
      for (const s of result.spellingMistakes) {
        const key = s.right.toLowerCase();
        if (seen.has(key) || s.right.length < 2) continue;
        seen.add(key);
        latest = recordSpellingMistake(s.wrong, s.right, s.ruleEs);
      }
      for (const issue of localFound) {
        if (issue.severity !== 'spelling' || issue.right.length < 2) continue;
        const key = issue.right.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        latest = recordSpellingMistake(issue.wrong, issue.right, issue.ruleEs);
      }
      setSpellingVault(latest);

      if (wordCount >= 15 && !rewardedForQuestion[currentQuestion.id]) {
        setRewardedForQuestion((prev) => ({ ...prev, [currentQuestion.id]: true }));
        awardXp(15, 2);
      }
    } catch (err: unknown) {
      setAiError(
        err instanceof Error
          ? err.message
          : 'No se pudo conectar con la IA. Revisa tu clave API en Ajustes IA.'
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveToJournal = () => {
    if (!userText.trim() || !currentQuestion) return;
    const issuesCount = checkedSnapshot === userText
      ? localIssues.filter((i) => i.severity === 'spelling').length
      : scanLocalSpelling(userText).filter((i) => i.severity === 'spelling').length;

    const entry: SavedWritingEntry = {
      id: `wr-${Date.now()}`,
      questionId: currentQuestion.id,
      questionEn: currentQuestion.questionEn,
      date: new Date().toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      content: userText.trim(),
      wordCount,
      spellingErrorsFound: aiResult
        ? Math.max(issuesCount, aiResult.spellingMistakes.length)
        : issuesCount,
      aiScore: aiResult?.scoreOutOf100,
      aiCorrected: aiResult?.correctedVersionEn
    };
    const updated = saveWritingEntry(entry);
    setSavedEntries(updated);
    setSaveFeedback('Guardado en tu diario de Writing.');
  };

  const handleDeleteEntry = (entryId: string) => {
    setSavedEntries(deleteWritingEntry(entryId));
  };

  // ---- Handlers Pestaña 2: ¿Cómo se escribe? (escritura directa) ----
  const startDictationDeck = (filter: TrapFilter, vaultOverride?: PersonalSpellingMistake[]) => {
    const targets = buildDictationTargets(filter, vaultOverride ?? spellingVault);
    const shuffled = shuffleArray(targets);
    setDictFilter(filter);
    setDictDeck(shuffled);
    setDictIdx(0);
    setDictInput('');
    setDictAnswered(false);
    setDictCorrect(false);
    setDictShowPron(false);
    shouldFocusDictRef.current = true;
  };

  const handleDictSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!currentDictTarget || !dictInput.trim() || dictAnswered) return;

    const ok = dictInput.trim().toLowerCase() === currentDictTarget.word.toLowerCase();
    setDictCorrect(ok);
    setDictAnswered(true);

    if (ok) {
      setDictStreak((prev) => prev + 1);
      setSpellingVault(recordSpellingCorrect(currentDictTarget.word));
      awardXp(5, 0);
    } else {
      setDictStreak(0);
      setSpellingVault(
        recordSpellingMistake(
          dictInput.trim(),
          currentDictTarget.word,
          currentDictTarget.ruleEs
        )
      );
    }
  };

  const handleDictNext = useCallback(() => {
    shouldFocusDictRef.current = true;
    const pool =
      dictFilter === 'mistakes'
        ? buildDictationTargets('mistakes', spellingVault)
        : buildDictationTargets(dictFilter, spellingVault);

    if (pool.length === 0) {
      setDictDeck([]);
      setDictIdx(0);
    } else if (dictIdx + 1 >= dictDeck.length || dictFilter === 'mistakes') {
      const nextDeck = shuffleArray(pool, (item) => item.key === currentDictTarget?.key);
      setDictDeck(nextDeck);
      setDictIdx(0);
    } else {
      setDictIdx((prev) => prev + 1);
    }

    setDictInput('');
    setDictAnswered(false);
    setDictCorrect(false);
    setDictShowPron(false);
  }, [dictFilter, spellingVault, dictIdx, dictDeck.length, currentDictTarget]);

  const handleSwitchTab = (tab: WritingTab) => {
    if (tab === activeTab) return;
    setActiveTab(tab);
    if (tab === 'spelling') {
      const preferred: TrapFilter =
        activeMistakes.length > 0 && dictFilter === 'all' ? 'mistakes' : dictFilter;
      startDictationDeck(preferred);
    }
  };

  // Auto-foco en "¿Cómo se escribe?" al avanzar o entrar
  useEffect(() => {
    if (activeTab === 'spelling' && !dictAnswered && shouldFocusDictRef.current) {
      shouldFocusDictRef.current = false;
      dictInputRef.current?.focus();
    }
  }, [activeTab, dictAnswered, dictIdx]);

  // Atajo segundo Enter en "¿Cómo se escribe?" para avanzar al instante
  useEffect(() => {
    if (activeTab !== 'spelling' || !dictAnswered || !currentDictTarget) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.repeat || e.isComposing) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      const target = e.target;
      if (target instanceof HTMLElement && target.closest('input, textarea, select')) return;
      if (target instanceof HTMLElement && target.closest('button[aria-keyshortcuts="Enter"]')) {
        return;
      }

      e.preventDefault();
      handleDictNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, dictAnswered, currentDictTarget, handleDictNext]);

  const realSpellingIssues = localIssues.filter((i) => i.severity === 'spelling');
  const apostropheIssues = localIssues.filter((i) => i.severity === 'apostrophe');
  const mergedAiSpelling = useMemo(() => {
    if (!aiResult) return [];
    const seen = new Set<string>();
    const combined: { wrong: string; right: string; ruleEs: string }[] = [];
    for (const s of aiResult.spellingMistakes) {
      const k = `${s.wrong.toLowerCase()}->${s.right.toLowerCase()}`;
      if (!seen.has(k)) {
        seen.add(k);
        combined.push(s);
      }
    }
    for (const loc of realSpellingIssues) {
      const k = `${loc.wrong.toLowerCase()}->${loc.right.toLowerCase()}`;
      if (!seen.has(k)) {
        seen.add(k);
        combined.push({ wrong: loc.wrong, right: loc.right, ruleEs: loc.ruleEs });
      }
    }
    return combined;
  }, [aiResult, realSpellingIssues]);

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Cabecera editorial */}
      <section className="card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)] tracking-[-0.02em]">
              Writing y Ortografía
            </h2>
            <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-[var(--surface-2)] border border-[var(--border)] text-[var(--ink-muted)] tabular-nums">
              {savedEntries.length} textos
            </span>
            {activeMistakes.length > 0 && (
              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-[var(--crimson-soft)] border border-[var(--crimson-border)] text-[var(--crimson)] tabular-nums">
                {activeMistakes.length} fallos pendientes
              </span>
            )}
          </div>
          <p className="text-sm text-[var(--ink-muted)]">
            Responde preguntas sobre tu día o tu infancia y entrena la ortografía exacta de palabras trampa como <strong className="text-[var(--ink)]">night</strong>, <strong className="text-[var(--ink)]">Christmas</strong> o <strong className="text-[var(--ink)]">writing</strong>.
          </p>
        </div>
      </section>

      {/* Selector de 2 modos */}
      <div className="segmented">
        <button
          type="button"
          onClick={() => handleSwitchTab('prompts')}
          className={`segmented-item ${activeTab === 'prompts' ? 'segmented-item-active' : ''}`}
        >
          <PenLine className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Preguntas</span>
        </button>
        <button
          type="button"
          onClick={() => handleSwitchTab('spelling')}
          className={`segmented-item tabular-nums ${
            activeTab === 'spelling' ? 'segmented-item-active' : ''
          }`}
        >
          <Keyboard className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            ¿Cómo se escribe?{activeMistakes.length > 0 ? ` (${activeMistakes.length})` : ''}
          </span>
        </button>
      </div>

      {/* ==================== PESTAÑA 1: PREGUNTAS PERSONALES ==================== */}
      {activeTab === 'prompts' && currentQuestion && (
        <div className="space-y-4">
          {/* Filtros de categoría */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
              <button
                type="button"
                onClick={() => handleSelectQuestionFilter('all')}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap border transition-colors ${
                  questionFilter === 'all'
                    ? 'bg-[var(--ink)] text-white border-[var(--ink)]'
                    : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)]'
                }`}
              >
                Todas ({WRITING_QUESTIONS.length})
              </button>
              {WRITING_QUESTION_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectQuestionFilter(cat.id)}
                  className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap border transition-colors ${
                    questionFilter === cat.id
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <button type="button" onClick={handleNextQuestion} className="btn btn-secondary btn-sm">
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Otra pregunta</span>
            </button>
          </div>

          {/* Tarjeta de pregunta + editor */}
          <section className="card p-5 sm:p-6 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                <span className="px-2.5 py-0.5 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] font-mono">
                  {currentQuestion.level}
                </span>
                <span className="text-[var(--ink-subtle)] tabular-nums">
                  Pregunta {(questionIdx % questionDeck.length) + 1} de {questionDeck.length}
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--ink)] leading-snug">
                {currentQuestion.questionEn}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                {currentQuestion.questionEs}
              </p>
            </div>

            {/* Ayudas plegables */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowIdeas((prev) => !prev)}
                className="btn btn-secondary btn-sm text-xs"
              >
                <Lightbulb className="w-3.5 h-3.5 text-[var(--brass)]" aria-hidden="true" />
                <span>{showIdeas ? 'Ocultar ideas' : 'Ideas sobre qué contar'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowWords((prev) => !prev)}
                className="btn btn-secondary btn-sm text-xs"
              >
                <BookOpen className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>{showWords ? 'Ocultar palabras útiles' : 'Palabras útiles'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowModel((prev) => !prev)}
                className="btn btn-secondary btn-sm text-xs"
              >
                <Eye className="w-3.5 h-3.5 text-[var(--pine)]" aria-hidden="true" />
                <span>{showModel ? 'Ocultar ejemplo' : 'Ver ejemplo'}</span>
              </button>
            </div>

            {showIdeas && (
              <div className="inset-well p-3 text-xs space-y-1">
                <strong className="text-[var(--ink)] block">Ideas rápidas:</strong>
                <ul className="list-disc list-inside text-[var(--ink-muted)] space-y-0.5">
                  {currentQuestion.ideasEs.map((idea) => (
                    <li key={idea}>{idea}</li>
                  ))}
                </ul>
              </div>
            )}

            {showWords && (
              <div className="inset-well p-3 text-xs flex flex-wrap gap-1.5">
                {currentQuestion.usefulWords.map((w) => (
                  <span
                    key={w}
                    className="px-2 py-0.5 rounded-md bg-[var(--surface)] border border-[var(--border)] font-mono font-semibold text-[var(--accent)]"
                  >
                    {w}
                  </span>
                ))}
              </div>
            )}

            {showModel && (
              <div className="p-3.5 rounded-xl bg-[var(--pine-soft)] border border-[var(--pine-border)] text-xs sm:text-sm space-y-1">
                <strong className="text-[var(--pine)] block text-xs">
                  Respuesta modelo ({currentQuestion.level}):
                </strong>
                <p className="text-[var(--ink)] leading-relaxed">{currentQuestion.modelAnswerEn}</p>
              </div>
            )}

            {/* Textarea */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <label htmlFor="writing-practice-textarea" className="font-semibold text-[var(--ink)]">
                  Tu respuesta en inglés
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setBrowserSpellCheck((prev) => !prev)}
                    className="text-[11px] font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] underline"
                  >
                    Corrector navegador: {browserSpellCheck ? 'ON' : 'OFF'}
                  </button>
                  <span className="font-mono font-semibold text-[var(--ink-muted)] tabular-nums">
                    {wordCount} {wordCount === 1 ? 'palabra' : 'palabras'}
                  </span>
                </div>
              </div>

              <textarea
                id="writing-practice-textarea"
                name="writingPracticeText"
                value={userText}
                onChange={(e) => {
                  setUserText(e.target.value);
                  setSaveFeedback(null);
                }}
                rows={5}
                spellCheck={browserSpellCheck}
                autoCorrect={browserSpellCheck ? 'on' : 'off'}
                placeholder="Write 3–6 sentences about your day or memories. The browser spellchecker starts OFF so you really test your memory…"
                className="input-field leading-relaxed resize-y"
              />
            </div>

            {/* Botones de acción */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleCheckLocalSpelling}
                disabled={!userText.trim()}
                className="btn btn-primary btn-sm"
              >
                <SpellCheck className="w-4 h-4" aria-hidden="true" />
                <span>Comprobar ortografía</span>
              </button>

              <button
                type="button"
                onClick={handleCheckWithAI}
                disabled={!userText.trim() || aiLoading}
                className="btn btn-dark btn-sm"
              >
                {aiLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Corrigiendo…</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Corregir con IA</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleSaveToJournal}
                disabled={!userText.trim()}
                className="btn btn-secondary btn-sm"
              >
                <Save className="w-4 h-4" aria-hidden="true" />
                <span>Guardar en diario</span>
              </button>
            </div>

            {saveFeedback && (
              <p aria-live="polite" className="text-xs font-semibold text-[var(--pine)]">
                {saveFeedback}
              </p>
            )}

            {/* Resultado de comprobación local */}
            {checkedSnapshot !== null && !aiResult && (
              <div
                aria-live="polite"
                className={`p-4 rounded-xl border space-y-3 ${
                  realSpellingIssues.length === 0
                    ? 'bg-[var(--pine-soft)] border-[var(--pine-border)]'
                    : 'bg-[var(--crimson-soft)] border-[var(--crimson-border)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div
                    className={`flex items-center gap-2 text-sm font-bold ${
                      realSpellingIssues.length === 0
                        ? 'text-[var(--pine)]'
                        : 'text-[var(--crimson)]'
                    }`}
                  >
                    {realSpellingIssues.length === 0 ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                        <span>Sin faltas detectadas en el diccionario local</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                        <span className="tabular-nums">
                          {realSpellingIssues.length}{' '}
                          {realSpellingIssues.length === 1
                            ? 'falta de ortografía detectada'
                            : 'faltas de ortografía detectadas'}
                        </span>
                      </>
                    )}
                  </div>

                  {realSpellingIssues.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('spelling');
                        startDictationDeck('mistakes');
                      }}
                      className="text-xs font-semibold text-[var(--crimson)] underline"
                    >
                      Repasar en ¿Cómo se escribe?
                    </button>
                  )}
                </div>

                {localIssues.length > 0 && (
                  <>
                    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-3 text-sm leading-relaxed whitespace-pre-wrap">
                      {renderHighlightedText(checkedSnapshot, localIssues)}
                    </div>

                    <div className="space-y-2">
                      {realSpellingIssues.map((issue, idx) => (
                        <div
                          key={`${issue.wrong}-${idx}`}
                          className="bg-[var(--surface)] border border-[var(--crimson-border)] rounded-lg p-2.5 text-xs space-y-0.5"
                        >
                          <div className="flex items-center gap-2 flex-wrap font-mono">
                            <span className="text-[var(--crimson)] line-through font-semibold">
                              {issue.wrong}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-subtle)]" aria-hidden="true" />
                            <strong className="text-[var(--pine)]">{issue.right}</strong>
                          </div>
                          <p className="text-[var(--ink-muted)]">{issue.ruleEs}</p>
                        </div>
                      ))}

                      {apostropheIssues.map((issue, idx) => (
                        <div
                          key={`apos-${issue.wrong}-${idx}`}
                          className="bg-[var(--surface)] border border-[var(--brass-border)] rounded-lg p-2.5 text-xs space-y-0.5"
                        >
                          <div className="flex items-center gap-2 flex-wrap font-mono">
                            <span className="text-[var(--brass)] font-semibold">{issue.wrong}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-subtle)]" aria-hidden="true" />
                            <strong className="text-[var(--pine)]">{issue.right}</strong>
                          </div>
                          <p className="text-[var(--ink-muted)]">{issue.ruleEs}</p>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <p className="text-[11px] text-[var(--ink-muted)]">
                  Tip: la revisión local es instantánea y detecta cientos de trampas habituales; pulsa <strong>Corregir con IA</strong> para revisar también gramática y cualquier otra palabra.
                </p>
              </div>
            )}

            {/* Error IA / sin API key */}
            {aiError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-[var(--brass-soft)] border border-[var(--brass-border)] text-xs text-[var(--brass)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{aiError}</span>
                </div>
                {needsApiKey ? (
                  <button
                    type="button"
                    onClick={onOpenSettings}
                    className="btn btn-dark btn-sm shrink-0"
                  >
                    <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Abrir Ajustes IA</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    <button
                      type="button"
                      onClick={handleCheckWithAI}
                      disabled={aiLoading}
                      className="btn btn-dark btn-sm"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${aiLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
                      <span>Reintentar</span>
                    </button>
                    <button
                      type="button"
                      onClick={onOpenSettings}
                      className="btn btn-secondary btn-sm"
                    >
                      <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Cambiar modelo</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Resultado completo IA (Ortografía + Gramática + Upgrade) */}
            {aiResult && (
              <div aria-live="polite" className="space-y-3">
                <div className="p-4 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <strong className="font-display text-sm sm:text-base text-[var(--ink)]">
                      Evaluación IA · {aiResult.estimatedLevel}
                    </strong>
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] tabular-nums">
                      {aiResult.scoreOutOf100}/100
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                    {aiResult.generalFeedbackEs}
                  </p>
                </div>

                {/* Ortografía */}
                <div className="p-4 rounded-xl border bg-[var(--crimson-soft)] border-[var(--crimson-border)] space-y-2">
                  <h4 className="text-xs font-bold text-[var(--crimson)] uppercase tracking-wide">
                    Ortografía ({mergedAiSpelling.length})
                  </h4>
                  {mergedAiSpelling.length === 0 ? (
                    <p className="text-xs text-[var(--pine)] font-semibold">
                      No se detectaron faltas de ortografía.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {mergedAiSpelling.map((s, idx) => (
                        <div
                          key={`${s.wrong}-${idx}`}
                          className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-2.5 text-xs space-y-0.5"
                        >
                          <div className="flex items-center gap-2 font-mono">
                            <span className="text-[var(--crimson)] line-through font-semibold">
                              {s.wrong}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-subtle)]" aria-hidden="true" />
                            <strong className="text-[var(--pine)]">{s.right}</strong>
                          </div>
                          <p className="text-[var(--ink-muted)]">{s.ruleEs}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Gramática */}
                {aiResult.grammarCorrections.length > 0 && (
                  <div className="p-4 rounded-xl border bg-[var(--accent-soft)] border-[var(--accent-border)] space-y-2">
                    <h4 className="text-xs font-bold text-[var(--accent)] uppercase tracking-wide">
                      Gramática y expresión ({aiResult.grammarCorrections.length})
                    </h4>
                    <div className="space-y-2">
                      {aiResult.grammarCorrections.map((g, idx) => (
                        <div
                          key={idx}
                          className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-2.5 text-xs space-y-0.5"
                        >
                          <p className="text-[var(--crimson)] line-through">{g.original}</p>
                          <p className="text-[var(--pine)] font-semibold">{g.correction}</p>
                          <p className="text-[var(--ink-muted)]">{g.explanationEs}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[var(--pine-soft)] border border-[var(--pine-border)] text-xs space-y-1">
                    <strong className="text-[var(--pine)] block">Tu texto corregido</strong>
                    <p className="text-[var(--ink)] leading-relaxed">{aiResult.correctedVersionEn}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] text-xs space-y-1">
                    <strong className="text-[var(--accent)] block">Versión B2 natural</strong>
                    <p className="text-[var(--ink)] leading-relaxed">{aiResult.naturalUpgradeEn}</p>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Diario de textos guardados */}
          <section className="card p-4 sm:p-5 space-y-3">
            <button
              type="button"
              onClick={() => setShowSavedList((prev) => !prev)}
              className="w-full flex items-center justify-between text-left"
            >
              <span className="font-display font-bold text-sm sm:text-base text-[var(--ink)] tabular-nums">
                Mis textos guardados ({savedEntries.length})
              </span>
              {showSavedList ? (
                <ChevronUp className="w-4 h-4 text-[var(--ink-muted)]" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[var(--ink-muted)]" aria-hidden="true" />
              )}
            </button>

            {showSavedList && (
              <div className="space-y-2.5 pt-2 border-t border-[var(--border)]">
                {savedEntries.length === 0 ? (
                  <p className="text-xs text-[var(--ink-muted)]">
                    Aún no has guardado ningún texto. Escribe una respuesta arriba y pulsa «Guardar en diario».
                  </p>
                ) : (
                  savedEntries.map((entry) => (
                    <article key={entry.id} className="inset-well p-3.5 space-y-1.5 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="font-mono text-[11px] text-[var(--ink-subtle)] block">
                            {entry.date} · {entry.wordCount} palabras ·{' '}
                            {entry.spellingErrorsFound} faltas
                            {typeof entry.aiScore === 'number' ? ` · ${entry.aiScore}/100` : ''}
                          </span>
                          <strong className="text-[var(--ink)] block mt-0.5">
                            {entry.questionEn}
                          </strong>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteEntry(entry.id)}
                          aria-label="Borrar texto guardado"
                          className="icon-btn !min-w-[34px] !min-h-[34px] text-[var(--crimson)]"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-[var(--ink)] leading-relaxed whitespace-pre-wrap">
                        {entry.content}
                      </p>
                    </article>
                  ))
                )}
              </div>
            )}
          </section>
        </div>
      )}

      {/* ==================== PESTAÑA 2: ¿CÓMO SE ESCRIBE? (ESCRITURA DIRECTA) ==================== */}
      {activeTab === 'spelling' && (
        <div className="space-y-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
            {activeMistakes.length > 0 && (
              <button
                type="button"
                onClick={() => startDictationDeck('mistakes')}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap border transition-colors tabular-nums ${
                  dictFilter === 'mistakes'
                    ? 'bg-[var(--crimson)] text-white border-[var(--crimson)]'
                    : 'bg-[var(--crimson-soft)] text-[var(--crimson)] border-[var(--crimson-border)]'
                }`}
              >
                Mis fallos ({activeMistakes.length})
              </button>
            )}
            <button
              type="button"
              onClick={() => startDictationDeck('all')}
              className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap border transition-colors ${
                dictFilter === 'all'
                  ? 'bg-[var(--ink)] text-white border-[var(--ink)]'
                  : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)]'
              }`}
            >
              Todas ({SPELLING_TRAP_ITEMS.length})
            </button>
            {SPELLING_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => startDictationDeck(cat.id)}
                className={`px-3 py-2 rounded-lg font-semibold whitespace-nowrap border transition-colors ${
                  dictFilter === cat.id
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                    : 'bg-[var(--surface)] text-[var(--ink-muted)] border-[var(--border)] hover:text-[var(--ink)]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {!currentDictTarget ? (
            <div className="card p-8 text-center space-y-3 max-w-xl mx-auto">
              <CheckCircle2 className="w-8 h-8 text-[var(--pine)] mx-auto" aria-hidden="true" />
              <p className="font-display font-bold text-base text-[var(--ink)]">
                ¡Has dominado todos tus fallos pendientes!
              </p>
              <button
                type="button"
                onClick={() => startDictationDeck('all')}
                className="btn btn-primary btn-sm"
              >
                Practicar todas las palabras trampa
              </button>
            </div>
          ) : (
            <section className="card p-5 sm:p-6 space-y-4 max-w-xl mx-auto">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
                <span>
                  {dictFilter === 'mistakes' ? 'Repaso de fallos' : 'Dictado'} ·{' '}
                  {(dictIdx % dictDeck.length) + 1} de {dictDeck.length}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-[var(--brass-soft)] border border-[var(--brass-border)] text-[var(--brass)]">
                  Racha: {dictStreak}
                </span>
              </div>

              <div className="inset-well p-5 text-center space-y-1.5">
                <span className="text-xs font-medium text-[var(--ink-muted)] block">
                  Escríbela sin mirar (letra a letra)
                </span>
                <h3 className="font-display text-2xl font-bold text-[var(--ink)] capitalize">
                  {currentDictTarget.es}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                  {currentDictTarget.sentenceEn}
                </p>
              </div>

              {currentDictTarget.pron && (
                <div className="text-center">
                  {!dictShowPron ? (
                    <button
                      type="button"
                      onClick={() => setDictShowPron(true)}
                      className="text-xs font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1.5"
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      <span>Ver fonética</span>
                    </button>
                  ) : (
                    <span className="inline-block px-3 py-1 rounded-lg bg-[var(--brass-soft)] border border-[var(--brass-border)] text-xs font-mono font-semibold text-[var(--brass)]">
                      [{currentDictTarget.pron}]
                    </span>
                  )}
                </div>
              )}

              <form onSubmit={handleDictSubmit} className="space-y-3">
                <div>
                  <label htmlFor="spelling-dictation-input" className="sr-only">
                    Escribe la palabra en inglés con ortografía exacta
                  </label>
                  <input
                    ref={dictInputRef}
                    id="spelling-dictation-input"
                    name="spellingDictationInput"
                    type="text"
                    value={dictInput}
                    onChange={(e) => setDictInput(e.target.value)}
                    disabled={dictAnswered}
                    placeholder="Escribe la palabra exacta en inglés…"
                    className="input-field text-center font-mono font-bold"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                  />
                </div>

                {!dictAnswered && (
                  <button
                    type="submit"
                    disabled={!dictInput.trim()}
                    className="btn btn-primary w-full"
                  >
                    <span>Comprobar</span>
                    <SpellCheck className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </form>

              {dictAnswered && (
                <div
                  aria-live="polite"
                  className={`p-4 rounded-xl border space-y-3 ${
                    dictCorrect
                      ? 'bg-[var(--pine-soft)] border-[var(--pine-border)]'
                      : 'bg-[var(--crimson-soft)] border-[var(--crimson-border)]'
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 text-sm font-bold ${
                      dictCorrect ? 'text-[var(--pine)]' : 'text-[var(--crimson)]'
                    }`}
                  >
                    {dictCorrect ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                        <span>¡Ortografía clavada! (+5 XP)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                        <span>Revisemos las letras</span>
                      </>
                    )}
                  </div>

                  {!dictCorrect && (
                    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-lg p-3 space-y-2 text-center">
                      <span className="text-[11px] font-medium text-[var(--ink-muted)] block">
                        Correcta letra a letra:
                      </span>
                      <div className="flex items-center justify-center gap-1 flex-wrap font-mono text-base font-bold">
                        {diffWordLetters(dictInput, currentDictTarget.word).map((cell, idx) => (
                          <span
                            key={idx}
                            className={`px-1.5 py-0.5 rounded border ${
                              cell.ok
                                ? 'bg-[var(--pine-soft)] border-[var(--pine-border)] text-[var(--pine)]'
                                : 'bg-[var(--crimson-soft)] border-[var(--crimson-border)] text-[var(--crimson)]'
                            }`}
                          >
                            {cell.char}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-[var(--ink-muted)]">
                        Escribiste:{' '}
                        <span className="font-mono text-[var(--crimson)] font-semibold">
                          {dictInput}
                        </span>{' '}
                        → Correcta:{' '}
                        <strong className="font-mono text-[var(--pine)]">
                          {currentDictTarget.word}
                        </strong>
                      </p>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-[var(--ink)]">{currentDictTarget.ruleEs}</p>

                  <button
                    type="button"
                    onClick={handleDictNext}
                    aria-keyshortcuts="Enter"
                    className="btn btn-dark w-full"
                  >
                    <span>Siguiente palabra (Enter)</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
