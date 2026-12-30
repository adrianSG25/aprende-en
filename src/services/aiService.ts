import { AIConfig, Exercise, Level, ExerciseCategory } from '../types';
import { fetchOnlineEpisodeData, TVEpisodeInfo } from './tvEpisodeService';
import { fetchOnlineSongLyrics, SongLyricsInfo } from './songLyricsService';

const AI_CONFIG_KEY = 'engdrill_ai_config_v1';

export function getAIConfig(): AIConfig {
  try {
    const raw = localStorage.getItem(AI_CONFIG_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {
    provider: 'groq',
    apiKey: '',
    model: 'auto'
  };
}

export function saveAIConfig(config: AIConfig): void {
  localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(config));
}

// Detecta automáticamente el proveedor real según el prefijo de la API Key para evitar errores 404
function resolveProviderAndEndpoint(config: AIConfig): {
  provider: 'groq' | 'gemini' | 'openai' | 'xai' | 'openrouter';
  baseUrl: string;
  apiKey: string;
} {
  const key = config.apiKey.trim();

  if (key.startsWith('AIza')) {
    return {
      provider: 'gemini',
      baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
      apiKey: key
    };
  }
  if (key.startsWith('xai-')) {
    return {
      provider: 'xai',
      baseUrl: 'https://api.x.ai/v1',
      apiKey: key
    };
  }
  if (key.startsWith('sk-or-')) {
    return {
      provider: 'openrouter',
      baseUrl: 'https://openrouter.ai/api/v1',
      apiKey: key
    };
  }
  if (key.startsWith('gsk_')) {
    return {
      provider: 'groq',
      baseUrl: 'https://api.groq.com/openai/v1',
      apiKey: key
    };
  }
  if (key.startsWith('sk-')) {
    return {
      provider: 'openai',
      baseUrl: 'https://api.openai.com/v1',
      apiKey: key
    };
  }

  // Si no tiene prefijo estándar, usar lo seleccionado en el desplegable
  if (config.provider === 'gemini') {
    return {
      provider: 'gemini',
      baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
      apiKey: key
    };
  }
  if (config.provider === 'openai') {
    return {
      provider: 'openai',
      baseUrl: 'https://api.openai.com/v1',
      apiKey: key
    };
  }
  return {
    provider: 'groq',
    baseUrl: 'https://api.groq.com/openai/v1',
    apiKey: key
  };
}

// Error específico para diferenciar timeouts de otros fallos y activar failover automático
class LLMTimeoutError extends Error {
  readonly isTimeout = true;
  constructor(message: string) {
    super(message);
    this.name = 'LLMTimeoutError';
  }
}

// Fetch con límite de tiempo para evitar peticiones colgadas en redes móviles
async function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs: number = 18000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new LLMTimeoutError(
        `La IA tardó más de ${Math.round(timeoutMs / 1000)}s en responder. Reinténtalo o elige un modelo más rápido en Ajustes IA.`
      );
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

// Consulta en vivo a la API qué modelos tiene disponibles esta cuenta/clave y elige el mejor modelo de texto
export async function fetchAvailableModelsForKey(config: AIConfig): Promise<string[]> {
  const resolved = resolveProviderAndEndpoint(config);
  if (!resolved.apiKey) return [];

  if (resolved.provider === 'gemini') {
    const fastGeminiFallbacks = [
      'gemini-2.5-flash-lite',
      'gemini-2.5-flash',
      'gemini-3.8-flash',
      'gemini-3.5-flash-lite',
      'gemini-4-hydrogen'
    ];
    try {
      const res = await fetchWithTimeout(`${resolved.baseUrl}/models?key=${resolved.apiKey}`, {}, 8000);
      if (!res.ok) return fastGeminiFallbacks;
      const data = await res.json();
      const rawModels: any[] = data.models || [];
      const filtered = rawModels.filter((m) => {
        const sup = m.supportedGenerationMethods;
        const hasGen = !Array.isArray(sup) || sup.includes('generateContent');
        const name = (m.name || '').toLowerCase();
        if (!hasGen) return false;
        if (!name.includes('gemini')) return false;
        if (
          name.includes('embedding') ||
          name.includes('imagen') ||
          name.includes('veo') ||
          name.includes('lyria') ||
          name.includes('tts') ||
          name.includes('live') ||
          name.includes('audio') ||
          name.includes('transcribe') ||
          name.includes('image') ||
          name.includes('robotics') ||
          name.includes('deep-research') ||
          name.includes('2.0') ||
          name.includes('1.5') ||
          name.includes('1.0')
        ) {
          return false;
        }
        return true;
      });

      const models: string[] = filtered.map((m) => (m.name || '').replace('models/', ''));

      const preferredOrder = [
        'gemini-2.5-flash-lite',
        'gemini-2.5-flash',
        'gemini-3.8-flash',
        'gemini-3.5-flash-lite',
        'gemini-4-hydrogen',
        'gemini-3.6-flash',
        'gemini-4-argon',
        'gemini-4-neon',
        'gemini-4-carbon'
      ];

      models.sort((a, b) => {
        const idxA = preferredOrder.findIndex((p) => a.toLowerCase().includes(p.toLowerCase()));
        const idxB = preferredOrder.findIndex((p) => b.toLowerCase().includes(p.toLowerCase()));
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.localeCompare(b);
      });

      return models.length > 0 ? models : fastGeminiFallbacks;
    } catch {
      return fastGeminiFallbacks;
    }
  }

  try {
    const res = await fetchWithTimeout(
      `${resolved.baseUrl}/models`,
      {
        headers: {
          Authorization: `Bearer ${resolved.apiKey}`
        }
      },
      8000
    );
    if (!res.ok) return [];
    const data = await res.json();
    const rawIds: string[] = (data.data || []).map((m: { id: string }) => m.id);

    // Filtrar modelos que NO son de chat/texto (ej. whisper, tts, guard, embedding, moderation, vision-only)
    const chatModels = rawIds.filter((id) => {
      const low = id.toLowerCase();
      if (
        low.includes('whisper') ||
        low.includes('tts') ||
        low.includes('guard') ||
        low.includes('embed') ||
        low.includes('moderation') ||
        low.includes('dall-e') ||
        low.includes('audio') ||
        low.includes('realtime') ||
        low.includes('transcribe') ||
        low.includes('playai') ||
        low.includes('allam')
      ) {
        return false;
      }
      return true;
    });

    // Priorizar modelos rápidos de chat/JSON antes que modelos reasoning pesados
    const preferredOrder = [
      'llama-3.3-70b-versatile',
      'llama-3.1-8b-instant',
      'gpt-4o-mini',
      'gpt-4.1-mini',
      'grok-3-mini',
      'grok-3',
      'grok-2-latest',
      'meta-llama/llama-4-scout-17b-16e-instruct',
      'meta-llama/llama-4-maverick-17b-128e-instruct',
      'openai/gpt-oss-20b',
      'openai/gpt-oss-120b',
      'gemma2-9b-it',
      'llama3-70b-8192',
      'llama3-8b-8192',
      'gpt-4o',
      'qwen/qwen3-32b',
      'qwen-qwq-32b',
      'deepseek-r1-distill-llama-70b'
    ];

    chatModels.sort((a, b) => {
      const idxA = preferredOrder.findIndex((p) => a.toLowerCase().includes(p.toLowerCase()));
      const idxB = preferredOrder.findIndex((p) => b.toLowerCase().includes(p.toLowerCase()));
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });

    return chatModels;
  } catch {
    return [];
  }
}

function extractCleanJson(text: string): string {
  const trimmed = text.trim();
  // Quitar etiquetas <think>...</think> si el modelo es de razonamiento (DeepSeek/Qwen)
  const withoutThink = trimmed.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  const fenceMatch = withoutThink.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch) return fenceMatch[1].trim();
  const firstBrace = withoutThink.indexOf('{');
  const lastBrace = withoutThink.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return withoutThink.slice(firstBrace, lastBrace + 1);
  }
  return withoutThink;
}

interface LLMCallOptions {
  temperature?: number;
  useGoogleSearch?: boolean;
  timeoutMs?: number;
}

interface LLMCallResult {
  json: string;
  usedWebSearch: boolean;
}

function extractGeminiResponseText(data: any): string {
  const parts: Array<{ text?: string; thought?: boolean }> =
    data?.candidates?.[0]?.content?.parts || [];
  const nonThoughtText = parts
    .filter((p) => typeof p?.text === 'string' && !p.thought)
    .map((p) => p.text)
    .join('\n')
    .trim();
  if (nonThoughtText) return nonThoughtText;
  return (parts[0]?.text || '').trim();
}

async function callLLMJsonDetailed(
  systemPrompt: string,
  userPrompt: string,
  config: AIConfig,
  options?: LLMCallOptions
): Promise<LLMCallResult> {
  if (!config.apiKey.trim()) {
    throw new Error('No has configurado una API Key todavía. Haz clic en el botón "Ajustes IA" arriba a la derecha.');
  }

  const resolved = resolveProviderAndEndpoint(config);
  const temperature = options?.temperature ?? 0.4;
  const wantSearch = Boolean(options?.useGoogleSearch);
  const timeoutMs = options?.timeoutMs ?? (wantSearch ? 32000 : 20000);
  const fallbackTimeoutMs = wantSearch ? 22000 : 15000;

  // 1) Proveedor Gemini
  if (resolved.provider === 'gemini') {
    const candidateModels: string[] = [];
    if (
      config.model &&
      config.model !== 'auto' &&
      config.model.includes('gemini') &&
      !config.model.includes('2.0') &&
      !config.model.includes('1.5')
    ) {
      candidateModels.push(config.model);
    }

    const defaultGeminiCandidates = [
      'gemini-2.5-flash-lite',
      'gemini-2.5-flash',
      'gemini-3.8-flash',
      'gemini-3.5-flash-lite',
      'gemini-4-hydrogen',
      'gemini-4-argon',
      'gemini-4-neon'
    ];

    for (const m of defaultGeminiCandidates) {
      if (!candidateModels.includes(m)) {
        candidateModels.push(m);
      }
    }

    let lastErr = '';
    let sawRateLimit = false;
    let sawTimeout = false;
    let timeoutCount = 0;
    let hadCandidateFailure = false;
    const rateLimitedModels: string[] = [];
    const timedOutModels: string[] = [];
    const triedModels = new Set<string>();

    const postGemini = async (
      mdl: string,
      withSearch: boolean,
      disableThinking: boolean,
      attemptTimeoutMs: number
    ) => {
      const url = `${resolved.baseUrl}/models/${mdl}:generateContent?key=${resolved.apiKey}`;
      const promptSuffix = withSearch
        ? '\n\nIMPORTANT: Respond ONLY with a single valid JSON object. No markdown fences, no extra text.'
        : '';

      const generationConfig: Record<string, unknown> = { temperature };
      if (!withSearch) {
        // No combinar responseMimeType application/json con googleSearch (evita HTTP 400 en Gemini 2.5)
        generationConfig.responseMimeType = 'application/json';
      }
      if (disableThinking && mdl.includes('2.5') && !mdl.includes('lite')) {
        // Desactivar thinking en Gemini 2.5 para evitar respuestas lentas (>20s) en JSON estructurado
        generationConfig.thinkingConfig = { thinkingBudget: 0 };
      }

      const body: Record<string, unknown> = {
        contents: [
          { role: 'user', parts: [{ text: `${systemPrompt}\n\n${userPrompt}${promptSuffix}` }] }
        ],
        generationConfig,
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' }
        ]
      };

      if (withSearch) {
        body.tools = [{ googleSearch: {} }];
      }

      return fetchWithTimeout(
        url,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        },
        attemptTimeoutMs
      );
    };

    const callGeminiModel = async (
      mdl: string,
      attemptTimeoutMs: number
    ): Promise<LLMCallResult | null> => {
      const sentThinkingConfig = mdl.includes('2.5') && !mdl.includes('lite');
      let useSearch = wantSearch;
      let res = await postGemini(mdl, useSearch, sentThinkingConfig, attemptTimeoutMs);

      // Si algún modelo rechaza thinkingConfig con 400, reintentar sin ese campo
      if (res.status === 400 && sentThinkingConfig) {
        res = await postGemini(mdl, useSearch, false, attemptTimeoutMs);
      }

      // Si el modelo o la cuenta rechaza googleSearch (400/403) o agota cuota de búsqueda (429), reintentar el mismo modelo sin tools
      if (useSearch && (res.status === 400 || res.status === 403 || res.status === 429)) {
        useSearch = false;
        res = await postGemini(mdl, false, sentThinkingConfig, attemptTimeoutMs);
        if (res.status === 400 && sentThinkingConfig) {
          res = await postGemini(mdl, false, false, attemptTimeoutMs);
        }
      }

      if (res.ok) {
        const data = await res.json();
        const rawText = extractGeminiResponseText(data);
        if (!rawText) {
          const finishReason = data?.candidates?.[0]?.finishReason;
          const blockReason = data?.promptFeedback?.blockReason;
          lastErr = `Respuesta vacía o filtrada por el modelo (${finishReason || blockReason || 'sin texto'})`;
          return null;
        }
        const grounding = data?.candidates?.[0]?.groundingMetadata;
        const usedWebSearch = Boolean(
          grounding?.groundingChunks?.length || grounding?.webSearchQueries?.length
        );
        if (!config.model || config.model === 'auto' || hadCandidateFailure) {
          saveAIConfig({ ...config, model: mdl });
        }
        return {
          json: extractCleanJson(rawText),
          usedWebSearch
        };
      }
      if (res.status === 401 || res.status === 403) {
        throw new Error('La API Key de Gemini no es válida o no tiene permisos. Revísala en "Ajustes IA".');
      }
      if (res.status === 429) {
        sawRateLimit = true;
        rateLimitedModels.push(mdl);
        lastErr = await res.text();
        return null;
      }
      lastErr = await res.text();
      return null;
    };

    for (const mdl of candidateModels.slice(0, 5)) {
      triedModels.add(mdl);
      const attemptTimeout = timeoutCount > 0 ? fallbackTimeoutMs : timeoutMs;
      try {
        const result = await callGeminiModel(mdl, attemptTimeout);
        if (result !== null) return result;
        hadCandidateFailure = true;
      } catch (err: unknown) {
        if (err instanceof LLMTimeoutError) {
          sawTimeout = true;
          hadCandidateFailure = true;
          timeoutCount++;
          timedOutModels.push(mdl);
          lastErr = err.message;
          if (timeoutCount >= 2) break;
          continue;
        }
        throw err;
      }
    }

    // Descubrimiento dinámico acotado si los modelos iniciales devolvieron 404/429/error
    if (timeoutCount < 2) {
      const dynamicModels = await fetchAvailableModelsForKey(config);
      for (const mdl of dynamicModels.filter((m) => !triedModels.has(m)).slice(0, 3)) {
        triedModels.add(mdl);
        const attemptTimeout = timeoutCount > 0 ? fallbackTimeoutMs : timeoutMs;
        try {
          const result = await callGeminiModel(mdl, attemptTimeout);
          if (result !== null) return result;
          hadCandidateFailure = true;
        } catch (err: unknown) {
          if (err instanceof LLMTimeoutError) {
            sawTimeout = true;
            hadCandidateFailure = true;
            timeoutCount++;
            timedOutModels.push(mdl);
            lastErr = err.message;
            if (timeoutCount >= 2) break;
            continue;
          }
          throw err;
        }
      }
    }

    if (sawTimeout && timedOutModels.length > 0 && !sawRateLimit) {
      throw new Error(
        `La IA tardó demasiado en responder (${timedOutModels.join(', ')}). Reinténtalo o elige un modelo más rápido (p. ej. gemini-2.5-flash-lite) en Ajustes IA.`
      );
    }

    if (sawRateLimit) {
      if (/limit:\s*0/i.test(lastErr)) {
        throw new Error(
          'Tu clave de Gemini no tiene cuota activa para esos modelos (limit: 0). Si tienes Google AI Pro/Ultra, reclama tus créditos en aistudio.google.com o cambia de modelo en "Ajustes IA" (p. ej. gemini-2.5-flash-lite).'
        );
      }
      throw new Error(
        `Límite de peticiones de Gemini (429) alcanzado en los modelos probados (${rateLimitedModels.join(', ')}). Espera unos segundos o selecciona otro modelo en "Ajustes IA".`
      );
    }

    if (sawTimeout && timedOutModels.length > 0) {
      throw new Error(
        `La IA tardó demasiado en responder (${timedOutModels.join(', ')}). Reinténtalo o elige un modelo más rápido (p. ej. gemini-2.5-flash-lite) en Ajustes IA.`
      );
    }

    throw new Error(`Error de Gemini API: ${lastErr}`);
  }

  // 2) Proveedores compatibles con OpenAI (Groq, xAI Grok, OpenAI, OpenRouter)
  // Probar directo el modelo guardado si existe; solo consultar /models en 'auto' o ante fallo de modelo
  const fastProviderDefault =
    resolved.provider === 'xai'
      ? 'grok-3-mini'
      : resolved.provider === 'openai'
      ? 'gpt-4o-mini'
      : 'llama-3.1-8b-instant';

  const hasSavedModel = Boolean(config.model && config.model !== 'auto');
  const candidateModels: string[] = [];

  if (hasSavedModel) {
    candidateModels.push(config.model);
  } else {
    const discoveredModels = await fetchAvailableModelsForKey(config);
    candidateModels.push(...discoveredModels);
  }

  if (candidateModels.length === 0) {
    candidateModels.push(fastProviderDefault);
  }

  let lastErrorText = '';
  let sawTimeout = false;
  let timeoutCount = 0;
  const timedOutModels: string[] = [];
  const tried = new Set<string>();

  for (let i = 0; i < candidateModels.length && tried.size < 3; i++) {
    const modelToTry = candidateModels[i];
    if (tried.has(modelToTry)) continue;
    tried.add(modelToTry);

    const attemptTimeout = timeoutCount > 0 ? fallbackTimeoutMs : timeoutMs;
    let res: Response;
    try {
      res = await fetchWithTimeout(
        `${resolved.baseUrl}/chat/completions`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${resolved.apiKey}`
          },
          body: JSON.stringify({
            model: modelToTry,
            temperature,
            messages: [
              { role: 'system', content: systemPrompt + '\nIMPORTANT: Respond ONLY with a valid JSON object. No markdown, no extra text.' },
              { role: 'user', content: userPrompt }
            ]
          })
        },
        attemptTimeout
      );
    } catch (err: unknown) {
      if (err instanceof LLMTimeoutError) {
        sawTimeout = true;
        timeoutCount++;
        timedOutModels.push(modelToTry);
        lastErrorText = err.message;
        if (timeoutCount >= 2) break;
        if (hasSavedModel && i === 0) {
          const discovered = await fetchAvailableModelsForKey(config);
          for (const m of discovered) {
            if (!tried.has(m)) candidateModels.push(m);
          }
          if (!tried.has(fastProviderDefault) && !candidateModels.includes(fastProviderDefault)) {
            candidateModels.push(fastProviderDefault);
          }
        }
        continue;
      }
      throw err;
    }

    if (res.ok) {
      const data = await res.json();
      const content = data.choices?.[0]?.message?.content || '{}';
      if (config.model !== modelToTry) {
        saveAIConfig({ ...config, model: modelToTry });
      }
      return {
        json: extractCleanJson(content),
        usedWebSearch: false
      };
    }

    const errText = await res.text();
    lastErrorText = `(${res.status}) ${errText}`;

    if (res.status === 401 || res.status === 403) {
      throw new Error('La API Key introducida no es válida o ha caducado. Revisa la clave en "Ajustes IA".');
    }
    if (res.status === 429) {
      throw new Error('Límite temporal de peticiones alcanzado (429). Espera unos segundos e inténtalo de nuevo.');
    }

    if (hasSavedModel && i === 0 && (res.status === 404 || res.status === 400)) {
      const discovered = await fetchAvailableModelsForKey(config);
      for (const m of discovered) {
        if (!tried.has(m)) candidateModels.push(m);
      }
    }
  }

  if (sawTimeout && timedOutModels.length > 0) {
    throw new Error(
      `La IA tardó demasiado en responder (${timedOutModels.join(', ')}). Reinténtalo o elige un modelo más rápido (p. ej. ${fastProviderDefault}) en Ajustes IA.`
    );
  }

  throw new Error(`No se pudo completar la petición con ningún modelo disponible: ${lastErrorText}`);
}

async function callLLMJson(
  systemPrompt: string,
  userPrompt: string,
  config: AIConfig,
  options?: LLMCallOptions
): Promise<string> {
  const res = await callLLMJsonDetailed(systemPrompt, userPrompt, config, options);
  return res.json;
}

export async function generateAIExercisesBatch(
  level: Level,
  category: ExerciseCategory,
  customFocus: string,
  count: number = 5
): Promise<Exercise[]> {
  const config = getAIConfig();
  const sys = `You are an expert Cambridge English (A2+ to B2 Advanced) grammar and Use of English teacher for Spanish speakers.
Return ONLY valid JSON with the shape:
{
  "exercises": [
    {
      "level": "${level}",
      "category": "${category}",
      "topicLabel": "Short topic name",
      "type": "transformation" | "cloze" | "error_correction" | "translation" | "word_formation",
      "prompt": "Clear instruction in Spanish",
      "baseSentence": "Original English sentence (for transformation, error_correction, or word_formation)",
      "keyWord": "KEYWORD IN CAPS (if transformation or word_formation)",
      "spanishHint": "Target English sentence with ___ gap (for transformation) or Spanish translation",
      "acceptedAnswers": ["valid answer 1", "valid answer 2 with contraction"],
      "explanation": "Detailed grammatical explanation in Spanish explaining why this is the right answer",
      "grammarRule": "Short formula"
    }
  ]
}`;

  const usr = `Generate ${count} rigorous, non-repetitive English exercises for level ${level}, category "${category}".
Special user focus: "${customFocus || 'Mix of Key Word Transformations, Error Correction, Phrasal Verbs, and Cloze'}".
Make sure acceptedAnswers correspond ONLY to what goes inside the ___ gap (or the corrected phrase), and include both contracted and uncontracted variants.`;

  const jsonStr = await callLLMJson(sys, usr, config, { timeoutMs: 20000 });
  const parsed = JSON.parse(jsonStr);
  const list = Array.isArray(parsed.exercises) ? parsed.exercises : [];

  return list.map((item: Partial<Exercise>, idx: number) => ({
    id: `ai-ex-${Date.now()}-${idx}`,
    level: (item.level as Level) || level,
    category: (item.category as ExerciseCategory) || category,
    topicLabel: item.topicLabel || 'Ejercicio Generado por IA',
    type: item.type || 'transformation',
    prompt: item.prompt || 'Completa el ejercicio:',
    baseSentence: item.baseSentence,
    keyWord: item.keyWord,
    spanishHint: item.spanishHint,
    acceptedAnswers: Array.isArray(item.acceptedAnswers) && item.acceptedAnswers.length > 0 ? item.acceptedAnswers : [''],
    explanation: item.explanation || 'Explicación generada por IA.',
    grammarRule: item.grammarRule || `${level} Grammar`
  }));
}

export interface AIWritingCorrectionResult {
  estimatedLevel: string;
  scoreOutOf100: number;
  generalFeedbackEs: string;
  correctedVersionEn: string;
  b2AdvancedUpgradeEn: string;
  lineByLineCorrections: {
    original: string;
    correction: string;
    explanationEs: string;
  }[];
  generatedDrillExercises: Exercise[];
}

// Filtra correcciones tiquismiquis (guiones como second hand vs second-hand, mayúsculas, apóstrofes, comas o erratas de 1 letra)
function isPedanticOrMinorOrthography(wrong: string, right: string): boolean {
  if (!wrong || !right) return true;
  const clean = (s: string) =>
    s
      .toLowerCase()
      .replace(/[-–—]/g, ' ')
      .replace(/[.,!?;:'"’()]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const cw = clean(wrong);
  const cr = clean(right);

  // Si al quitar guiones, signos de puntuación, apóstrofes y mayúsculas son iguales (ej. "second hand" vs "second-hand", "dont" vs "don't", "monday" vs "Monday"), ignorar el error
  if (cw === cr) return true;

  // Si tienen exactamente las mismas palabras y solo hay 1 letra de diferencia por errata de teclado en una palabra de >= 5 letras, no marcarlo como fallo gramatical
  const wWords = cw.split(' ');
  const rWords = cr.split(' ');
  if (wWords.length === rWords.length) {
    let totalCharDiff = 0;
    let sameStructure = true;
    for (let i = 0; i < wWords.length; i++) {
      const a = wWords[i];
      const b = rWords[i];
      if (a === b) continue;
      if (Math.abs(a.length - b.length) <= 1 && Math.max(a.length, b.length) >= 5) {
        // Calcular diferencia simple
        let mismatches = Math.abs(a.length - b.length);
        const minLen = Math.min(a.length, b.length);
        for (let c = 0; c < minLen; c++) {
          if (a[c] !== b[c]) mismatches++;
        }
        if (mismatches <= 2) {
          totalCharDiff += 1;
          continue;
        }
      }
      sameStructure = false;
    }
    if (sameStructure && totalCharDiff <= 1) return true;
  }

  return false;
}

export async function evaluateWritingWithAI(
  userText: string,
  targetLevel: Level,
  promptTitle: string
): Promise<AIWritingCorrectionResult> {
  const config = getAIConfig();
  const sys = `You are a practical, encouraging English Writing Coach (from A2+ to B2 Advanced) helping a Spanish speaker communicate naturally in real-world and work contexts.
CRITICAL RULE: DO NOT be pedantic about orthography or punctuation!
- NEVER mark hyphens (e.g. "second hand" vs "second-hand"), missing apostrophes ("dont" vs "don't"), capitalization ("monday" vs "Monday"), commas, or minor 1-letter keyboard typos as errors.
- ONLY correct real GRAMMATICAL errors (wrong verb tense, wrong preposition, wrong word order, missing subject, false friends) or unnatural phrasing.
Return ONLY valid JSON matching this exact structure:
{
  "estimatedLevel": "e.g. B1+ / B2",
  "scoreOutOf100": 82,
  "generalFeedbackEs": "Detailed paragraph in Spanish assessing grammar, vocabulary, connectors, and practical communication.",
  "correctedVersionEn": "The user's text with real grammatical and lexical errors fixed naturally.",
  "b2AdvancedUpgradeEn": "A B2+ (Advanced) version of the user's text using natural phrasal verbs and strong connectors.",
  "lineByLineCorrections": [
    {
      "original": "exact wrong grammar phrase from user",
      "correction": "corrected English phrase",
      "explanationEs": "Why it was grammatically wrong in Spanish"
    }
  ],
  "generatedDrillExercises": [
    {
      "level": "${targetLevel}",
      "category": "grammar",
      "topicLabel": "Basado en tu Writing",
      "type": "transformation",
      "prompt": "Corrige o transforma este punto basado en tu texto:",
      "baseSentence": "...",
      "keyWord": "...",
      "spanishHint": "... ___ ...",
      "acceptedAnswers": ["..."],
      "explanation": "...",
      "grammarRule": "..."
    }
  ]
}`;

  const usr = `Target Level: ${targetLevel}
Task Title: ${promptTitle}
Student's Text:
"""
${userText}
"""
Analyze the text focusing ONLY on real grammar/vocabulary (ignore hyphens, commas, apostrophes, and minor spelling slips).`;

  const jsonStr = await callLLMJson(sys, usr, config, { timeoutMs: 20000 });
  const parsed = JSON.parse(jsonStr);

  const rawCorrections = Array.isArray(parsed.lineByLineCorrections)
    ? parsed.lineByLineCorrections
    : [];
  const filteredCorrections = rawCorrections.filter(
    (c: { original?: string; correction?: string }) =>
      !isPedanticOrMinorOrthography(c.original || '', c.correction || '')
  );

  return {
    estimatedLevel: parsed.estimatedLevel || targetLevel,
    scoreOutOf100: typeof parsed.scoreOutOf100 === 'number' ? parsed.scoreOutOf100 : 80,
    generalFeedbackEs: parsed.generalFeedbackEs || 'Texto evaluado correctamente.',
    correctedVersionEn: parsed.correctedVersionEn || userText,
    b2AdvancedUpgradeEn: parsed.b2AdvancedUpgradeEn || userText,
    lineByLineCorrections: filteredCorrections,
    generatedDrillExercises: (Array.isArray(parsed.generatedDrillExercises) ? parsed.generatedDrillExercises : []).map(
      (ex: Partial<Exercise>, i: number) => ({
        id: `ai-wr-ex-${Date.now()}-${i}`,
        level: targetLevel,
        category: 'grammar',
        topicLabel: ex.topicLabel || 'Fallo de tu Writing',
        type: ex.type || 'transformation',
        prompt: ex.prompt || 'Completa el hueco:',
        baseSentence: ex.baseSentence,
        keyWord: ex.keyWord,
        spanishHint: ex.spanishHint,
        acceptedAnswers: Array.isArray(ex.acceptedAnswers) ? ex.acceptedAnswers : [''],
        explanation: ex.explanation || '',
        grammarRule: ex.grammarRule || ''
      })
    )
  };
}

// ==================== 3. GENERADOR DE HISTORIAS CON PREGUNTAS DE ESCRIBIR ====================

export interface AIStoryOpenQuestion {
  id: string;
  questionEn: string;
  questionEs: string;
  targetStructureHint: string;
  sampleIdealAnswer: string;
}

export interface AIGeneratedStory {
  id: string;
  level: Level;
  title: string;
  genre: string;
  paragraphs: string[];
  annotations: {
    phrase: string;
    type: 'grammar' | 'phrasal_verb' | 'connector' | 'vocab';
    label: string;
    explanationEs: string;
  }[];
  openQuestions: AIStoryOpenQuestion[];
}

export async function generateAIStoryWithOpenQuestions(
  level: Level,
  topicOrGenre: string
): Promise<AIGeneratedStory> {
  const config = getAIConfig();
  const sys = `You are a creative Cambridge English story writer (A2+ to B2 Advanced) for Spanish speakers.
Write an engaging 3-paragraph story at level ${level} rich in phrasal verbs, connectors, and target grammar structures of level ${level}.
Also create 4 OPEN-ENDED QUESTIONS about the story where the student must WRITE full sentences in English (NOT fill-in-the-blank, NOT multiple choice).
Return ONLY valid JSON with this structure:
{
  "title": "Engaging Story Title",
  "genre": "Misterio / Vida Real / Viajes / etc.",
  "paragraphs": [
    "Paragraph 1...",
    "Paragraph 2...",
    "Paragraph 3..."
  ],
  "annotations": [
    {
      "phrase": "exact substring from one of the paragraphs",
      "type": "grammar" | "phrasal_verb" | "connector" | "vocab",
      "label": "Name of structure or phrasal verb",
      "explanationEs": "Why it is used here in Spanish"
    }
  ],
  "openQuestions": [
    {
      "questionEn": "Open question in English about the story or asking what the student would have done...",
      "questionEs": "Traducción de la pregunta al español",
      "targetStructureHint": "Pista: Responde usando una frase completa (ej. usando Past Perfect / un condicional / un phrasal verb del texto)",
      "sampleIdealAnswer": "A complete model sentence in English answering the question."
    }
  ]
}`;

  const usr = `Level: ${level}. Topic/Genre preference: "${topicOrGenre || 'Una historia interesante con giro inesperado en la vida cotidiana, viajes o trabajo'}".
Ensure there are at least 5 annotations whose "phrase" matches exact substrings inside the paragraphs, and 4 openQuestions that require writing full sentences.`;

  const jsonStr = await callLLMJson(sys, usr, config, { timeoutMs: 20000 });
  const parsed = JSON.parse(jsonStr);

  return {
    id: `ai-story-${Date.now()}`,
    level,
    title: parsed.title || 'Historia Generada por IA',
    genre: parsed.genre || 'Narrativa IA',
    paragraphs: Array.isArray(parsed.paragraphs) && parsed.paragraphs.length > 0
      ? parsed.paragraphs
      : ['Once upon a time...'],
    annotations: Array.isArray(parsed.annotations) ? parsed.annotations : [],
    openQuestions: (Array.isArray(parsed.openQuestions) ? parsed.openQuestions : []).map(
      (q: Partial<AIStoryOpenQuestion>, idx: number) => ({
        id: `ai-sq-${Date.now()}-${idx}`,
        questionEn: q.questionEn || 'What happened in the story?',
        questionEs: q.questionEs || '¿Qué ocurrió en la historia?',
        targetStructureHint: q.targetStructureHint || 'Escribe una frase completa en inglés.',
        sampleIdealAnswer: q.sampleIdealAnswer || ''
      })
    )
  };
}

export interface OpenAnswerFeedback {
  isContentAccurate: boolean;
  scoreOutOf10: number;
  correctedUserSentence: string;
  b2UpgradeSentence: string;
  feedbackEs: string;
  errorsFound: {
    wrong: string;
    right: string;
    whyEs: string;
  }[];
}

export async function evaluateStoryOpenAnswerWithAI(
  storyParagraphs: string[],
  questionEn: string,
  userWrittenAnswer: string,
  level: Level
): Promise<OpenAnswerFeedback> {
  const config = getAIConfig();
  const sys = `You are a practical, real-world English coach evaluating a Spanish student's written answer to a reading comprehension & reflection question (Level ${level}).
CRITICAL RULE — NON-PEDANTIC ORTHOGRAPHY:
The student uses English for everyday life and work, NOT academic proofreading.
- NEVER mark missing or extra hyphens as errors (e.g., "second hand" vs "second-hand", "well known" vs "well-known" are 100% VALID).
- NEVER mark missing apostrophes in contractions ("dont", "cant", "im"), capitalization, commas/periods, or minor 1-letter keyboard typos as errors.
- ONLY report real grammatical, verb tense, preposition, word order, or vocabulary mistakes in "errorsFound".

Evaluate BOTH:
1) Whether their answer makes sense according to the story.
2) Real grammatical, preposition, or vocabulary errors in their sentence (ignoring trivial punctuation/hyphens).
Return ONLY valid JSON:
{
  "isContentAccurate": true,
  "scoreOutOf10": 8,
  "correctedUserSentence": "The student's sentence with real grammar/vocabulary errors fixed",
  "b2UpgradeSentence": "How a B2/B2+ native speaker would express the same idea using rich grammar/phrasal verbs",
  "feedbackEs": "Explicación clara y directa en español sobre si ha respondido bien a la pregunta y qué tal la gramática práctica (sin ser tiquismiquis con guiones o puntuación)",
  "errorsFound": [
    {
      "wrong": "exact real grammar/vocabulary error from student",
      "right": "corrected part",
      "whyEs": "Por qué estaba mal explicado en español"
    }
  ]
}`;

  const usr = `Story Text:
"""
${storyParagraphs.join('\n\n')}
"""
Question: "${questionEn}"
Student's Written Answer: "${userWrittenAnswer}"`;

  const jsonStr = await callLLMJson(sys, usr, config, { timeoutMs: 20000 });
  const parsed = JSON.parse(jsonStr);

  const rawErrors = Array.isArray(parsed.errorsFound) ? parsed.errorsFound : [];
  const filteredErrors = rawErrors.filter(
    (err: any) => !isPedanticOrMinorOrthography(err.wrong || '', err.right || '')
  );

  let finalScore = typeof parsed.scoreOutOf10 === 'number' ? parsed.scoreOutOf10 : 8;
  if (rawErrors.length > 0 && filteredErrors.length === 0 && finalScore < 9) {
    finalScore = 9.5;
  }

  return {
    isContentAccurate: parsed.isContentAccurate !== false,
    scoreOutOf10: finalScore,
    correctedUserSentence: parsed.correctedUserSentence || userWrittenAnswer,
    b2UpgradeSentence: parsed.b2UpgradeSentence || userWrittenAnswer,
    feedbackEs: parsed.feedbackEs || 'Respuesta revisada.',
    errorsFound: filteredErrors
  };
}

// ==================== 4. SITUACIONES DE LA VIDA REAL ("¿QUÉ LE RESPONDERÍAS?") ====================

export interface RoleplayScenario {
  id: string;
  level: Level;
  title: string;
  roleLabel: string;
  situationEs: string;
  characterSaysEn: string;
  characterSaysEs: string;
  yourGoalEs: string;
  usefulPhrases: string[];
  sampleResponseEn: string;
}

export async function generateAIRoleplayScenario(
  level: Level,
  customTopic: string
): Promise<RoleplayScenario> {
  const config = getAIConfig();
  const sys = `You are designing a practical real-life English conversational scenario (Level ${level}) for a Spanish speaker ("¿Qué le responderías?").
For example: at the mechanic's garage, landlord problem, airport desk, job negotiation, doctor, restaurant complaint, noisy neighbour, bank issue, etc.
Return ONLY valid JSON:
{
  "title": "Short title (e.g. En el Mecánico: Avería Cara)",
  "roleLabel": "Mechanic / Landlord / Boss / Flight Attendant / etc.",
  "situationEs": "Descripción en español del contexto en el que te encuentras",
  "characterSaysEn": "What the person says directly to you in natural English (2-3 sentences)",
  "characterSaysEs": "Traducción al español de lo que te acaba de decir",
  "yourGoalEs": "Tu objetivo al responderle (ej. Dile que es demasiado caro, pregúntale si hay una pieza de segunda mano y cuándo estará listo)",
  "usefulPhrases": ["phrase or phrasal verb 1", "phrase 2", "phrase 3"],
  "sampleResponseEn": "A natural, high-scoring model response in English"
}`;

  const usr = `Level: ${level}. Scenario topic: "${customTopic || 'Una situación cotidiana práctica donde tengas que defenderte, negociar o resolver un imprevisto en inglés'}".`;

  const jsonStr = await callLLMJson(sys, usr, config, { timeoutMs: 20000 });
  const parsed = JSON.parse(jsonStr);

  return {
    id: `rp-ai-${Date.now()}`,
    level,
    title: parsed.title || 'Situación en Vivo',
    roleLabel: parsed.roleLabel || 'Interlocutor',
    situationEs: parsed.situationEs || '',
    characterSaysEn: parsed.characterSaysEn || '',
    characterSaysEs: parsed.characterSaysEs || '',
    yourGoalEs: parsed.yourGoalEs || 'Respóndele con tus propias palabras en inglés.',
    usefulPhrases: Array.isArray(parsed.usefulPhrases) ? parsed.usefulPhrases : [],
    sampleResponseEn: parsed.sampleResponseEn || ''
  };
}

export interface RoleplayEvaluationResult {
  scoreOutOf10: number;
  naturalCorrectedResponseEn: string;
  b2NativeAlternativeEn: string;
  feedbackSummaryEs: string;
  errorsList: {
    wrong: string;
    right: string;
    explanationEs: string;
  }[];
  characterFollowUpEn: string;
  characterFollowUpEs: string;
}

export async function evaluateRoleplayResponseWithAI(
  scenario: RoleplayScenario,
  userResponseEn: string
): Promise<RoleplayEvaluationResult> {
  const config = getAIConfig();
  const sys = `You are a practical, real-world English coach for Spanish speakers (focused on everyday, informal, and workplace communication, NOT pedantic academic proofreading).
The user is responding in English to a real-life situation (${scenario.level}).
CRITICAL RULE — DO NOT BE PEDANTIC ABOUT ORTHOGRAPHY OR PUNCTUATION:
- NEVER flag missing or extra hyphens as mistakes! For example, writing "second hand" instead of "second-hand", "well known" instead of "well-known", or "full time" instead of "full-time" is 100% CORRECT and natural in real-world messages.
- NEVER flag missing apostrophes in contractions ("dont", "cant", "im", "wont"), capitalization, commas, periods, or minor 1-letter keyboard typos.
- ONLY include genuine grammar mistakes (wrong verb tense, wrong preposition, Spanish false friends, broken word order, wrong vocabulary choice) in "errorsList".

Analyze their written response:
1) Point out ONLY genuine grammar, vocabulary, preposition, or structure mistakes (ignore hyphens, punctuation, and minor typos).
2) Give them their exact sentence with any real grammar errors fixed naturally.
3) Give them a B2/B2+ native-sounding version using phrasal verbs or idiomatic expressions.
4) Write how the interlocutor (${scenario.roleLabel}) replies next so the user can keep the conversation going if they want!
Return ONLY valid JSON:
{
  "scoreOutOf10": 8,
  "naturalCorrectedResponseEn": "The student's response with real grammar errors fixed",
  "b2NativeAlternativeEn": "How a fluent B2/B2+ speaker would say it in real life",
  "feedbackSummaryEs": "Valoración directa en español sobre su respuesta y gramática práctica (sin ser tiquismiquis con guiones, mayúsculas o puntuación)",
  "errorsList": [
    {
      "wrong": "exact real grammar/vocabulary mistake written by student",
      "right": "correct English form",
      "explanationEs": "Explicación clara en español de por qué estaba mal gramaticalmente"
    }
  ],
  "characterFollowUpEn": "What the mechanic/boss/landlord replies back to the student's message in English",
  "characterFollowUpEs": "Traducción al español de esa nueva respuesta"
}`;

  const usr = `Situation: ${scenario.situationEs}
${scenario.roleLabel} said: "${scenario.characterSaysEn}"
Goal: ${scenario.yourGoalEs}
Student replied: "${userResponseEn}"`;

  const jsonStr = await callLLMJson(sys, usr, config, { timeoutMs: 20000 });
  const parsed = JSON.parse(jsonStr);

  const rawErrors = Array.isArray(parsed.errorsList) ? parsed.errorsList : [];
  const filteredErrors = rawErrors.filter(
    (err: any) => !isPedanticOrMinorOrthography(err.wrong || '', err.right || '')
  );

  let finalScore = typeof parsed.scoreOutOf10 === 'number' ? parsed.scoreOutOf10 : 8;
  if (rawErrors.length > 0 && filteredErrors.length === 0 && finalScore < 9) {
    finalScore = 9.5;
  }

  return {
    scoreOutOf10: finalScore,
    naturalCorrectedResponseEn: parsed.naturalCorrectedResponseEn || userResponseEn,
    b2NativeAlternativeEn: parsed.b2NativeAlternativeEn || userResponseEn,
    feedbackSummaryEs: parsed.feedbackSummaryEs || '¡Buena respuesta!',
    errorsList: filteredErrors,
    characterFollowUpEn: parsed.characterFollowUpEn || '',
    characterFollowUpEs: parsed.characterFollowUpEs || ''
  };
}

export interface GeneratedWordItem {
  es: string;
  en: string;
  acceptedAnswers: string[];
  pron: string;
  category: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'connector' | 'expression';
  exampleEn: string;
  exampleEs: string;
}

export async function generateCustomVocabularyWithAI(
  topicPrompt: string,
  count: number = 50,
  existingWords: string[] = []
): Promise<GeneratedWordItem[]> {
  const config = getAIConfig();
  const sys = `You are a native British English teacher creating practical vocabulary cards for a Spanish speaker.
The user requested vocabulary on: "${topicPrompt}".
Generate ${count} distinct, useful vocabulary items or expressions.
CRITICAL INSTRUCTION: Do NOT include any of these words that the user already learned:
${existingWords.slice(0, 120).join(', ')}

Return ONLY valid JSON with this exact structure:
{
  "words": [
    {
      "es": "Traducción clara y directa en español cotidiano",
      "en": "English word, past verb, or expression (lowercase unless proper noun)",
      "acceptedAnswers": ["en", "alternative form without to", "synonym"],
      "pron": "Pronunciación fonética escrita en español con tildes para leerla tal cual (ej. 'uént', 'túk', 'nó-ledzh', 'bi-jéi-vior')",
      "partOfSpeech": "verb" | "noun" | "adjective" | "connector" | "expression",
      "exampleEn": "Natural everyday British English sentence using the word",
      "exampleEs": "Traducción natural al español de la frase"
    }
  ]
}`;

  const usr = `Generate ${count} new words for topic: "${topicPrompt}". Make sure phonetic pronunciations are in Spanish syllables with tildes on stressed syllables (e.g. 'nó-ledzh', 'túk', 'uént').`;

  const jsonStr = await callLLMJson(sys, usr, config, { timeoutMs: 20000 });
  const parsed = JSON.parse(jsonStr);
  const list = Array.isArray(parsed.words) ? parsed.words : [];

  return list.map((item: any) => ({
    es: item.es || '',
    en: (item.en || '').trim(),
    acceptedAnswers: Array.isArray(item.acceptedAnswers) && item.acceptedAnswers.length > 0
      ? item.acceptedAnswers
      : [(item.en || '').trim()],
    pron: item.pron || '',
    category: topicPrompt.toLowerCase().includes('pasado') ? 'past_verbs' : 'custom_ai',
    partOfSpeech: item.partOfSpeech || (topicPrompt.toLowerCase().includes('verbo') ? 'verb' : 'noun'),
    exampleEn: item.exampleEn || '',
    exampleEs: item.exampleEs || ''
  }));
}

export async function explainWordInStoryContextWithAI(
  word: string,
  storySnippet: string
): Promise<{
  meaningEs: string;
  pron: string;
  partOfSpeech: string;
  exampleEn: string;
  exampleEs: string;
}> {
  const config = getAIConfig();
  const sys = `You are a British English tutor. The student is reading a text and encountered a word or expression they don't know: "${word}".
Provide a concise, practical breakdown for a Spanish speaker.
Return ONLY valid JSON:
{
  "meaningEs": "Significado exacto en español dentro de este contexto",
  "pron": "Pronunciación fonética en español con tildes (ej. 'nó-ledzh')",
  "partOfSpeech": "verbo / sustantivo / adjetivo / conector / phrasal verb",
  "exampleEn": "Another natural short sentence using this word",
  "exampleEs": "Traducción al español de la frase"
}`;

  const usr = `Word: "${word}". Context in story: "${storySnippet.slice(0, 300)}"`;
  const jsonStr = await callLLMJson(sys, usr, config, { timeoutMs: 20000 });
  const parsed = JSON.parse(jsonStr);

  return {
    meaningEs: parsed.meaningEs || 'Significado no disponible',
    pron: parsed.pron || '',
    partOfSpeech: parsed.partOfSpeech || 'palabra',
    exampleEn: parsed.exampleEn || '',
    exampleEs: parsed.exampleEs || ''
  };
}

// ==================== ANÁLISIS DE SERIES, PELÍCULAS Y CANCIONES CON IA ====================
export interface MediaWordItem {
  id: string;
  wordEn: string;
  pron: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'expression' | 'slang';
  acceptedMeaningsEs: string[];
  primaryMeaningEs: string;
  sceneContextEn: string;
  sceneContextEs: string;
  explanationWhyEs: string;
}

export interface MediaQuestionItem {
  id: string;
  questionEn: string;
  questionEs: string;
  sceneHintEs: string;
  sampleIdealAnswerEn: string;
  targetGrammarHint: string;
}

export interface MediaLyricStanza {
  id: string;
  labelEs?: string;
  originalEn: string;
  translationEs: string;
  noteEs?: string;
}

export interface MediaAnalysisSession {
  id: string;
  createdAt: number;
  mediaTitle: string;
  mediaType: 'series' | 'movie' | 'song';
  episodeOrPart: string;
  synopsisEs: string;
  words: MediaWordItem[];
  questions: MediaQuestionItem[];
  lyricStanzas?: MediaLyricStanza[];
  sourceStatus?: 'verified_lyrics' | 'user_lyrics' | 'verified_tv' | 'web_search' | 'unverified';
  sourceLabel?: string;
}

export function splitLyricsIntoStanzas(rawLyrics: string): string[] {
  const normalized = rawLyrics.replace(/\r\n?/g, '\n').trim();
  if (!normalized) return [];

  const rawBlocks = normalized
    .split(/\n\s*\n+/)
    .map((block) =>
      block
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    )
    .filter((lines) => lines.length > 0);

  // Si un bloque es solo una etiqueta tipo [Chorus] o [Verse 1], unirlo al bloque siguiente
  const mergedBlocks: string[][] = [];
  for (let i = 0; i < rawBlocks.length; i++) {
    const lines = rawBlocks[i];
    const isSingleHeader = lines.length === 1 && /^\[.*\]$/.test(lines[0]);
    if (isSingleHeader) {
      if (i + 1 < rawBlocks.length) {
        rawBlocks[i + 1] = [lines[0], ...rawBlocks[i + 1]];
      }
      continue;
    }
    mergedBlocks.push(lines);
  }

  // Trocear bloques muy largos (> 8 líneas, p. ej. letras sin líneas en blanco) en estrofas de 4 líneas
  const finalStanzas: string[] = [];
  for (const lines of mergedBlocks) {
    if (lines.length <= 8) {
      finalStanzas.push(lines.join('\n'));
    } else {
      for (let i = 0; i < lines.length; i += 4) {
        finalStanzas.push(lines.slice(i, i + 4).join('\n'));
      }
    }
  }

  return finalStanzas;
}

export async function translateSongStanzasWithAI(
  _mediaTitle: string,
  stanzasEn: string[]
): Promise<MediaLyricStanza[]> {
  if (stanzasEn.length === 0) return [];
  const config = getAIConfig();

  // Deduplicar estrofas repetidas (como estribillos) para ahorrar tokens y evitar truncamientos
  const uniqueList: string[] = [];
  const keyToUniqueIdx = new Map<string, number>();
  const stanzaToUniqueIdx = stanzasEn.map((stanza) => {
    const key = stanza.toLowerCase().replace(/\s+/g, ' ').trim();
    const existing = keyToUniqueIdx.get(key);
    if (existing !== undefined) return existing;
    const idx = uniqueList.length;
    keyToUniqueIdx.set(key, idx);
    uniqueList.push(stanza);
    return idx;
  });

  const numberedBlock = uniqueList
    .map((stanza, idx) => `[${idx + 1}]\n${stanza}`)
    .join('\n\n');

  const sys = `You are a bilingual English-to-Spanish language tutor creating an educational Spanish comprehension guide for numbered English stanzas.
For EVERY numbered stanza (1 to ${uniqueList.length}), write its natural Spanish translation preserving line breaks, plus a short Spanish section label and optional 1-sentence slang/nuance note.
CRITICAL: Output ONLY Spanish text inside "translationEs" and "noteEs" — NEVER copy or repeat the original English lines. Do NOT censor romantic or street slang meaning.
Return ONLY valid JSON with this exact shape:
{
  "stanzas": [
    {
      "index": 1,
      "labelEs": "Estrofa 1 / Pre-estribillo / Estribillo / Puente / Outro",
      "translationEs": "Traducción natural al español línea por línea",
      "noteEs": "Apunte breve en español explicando jerga, doble sentido o matiz si aporta valor; cadena vacía si es directa"
    }
  ]
}`;

  const usr = `Provide the Spanish educational translation and optional slang note for all ${uniqueList.length} numbered stanzas:\n\n${numberedBlock}`;

  const jsonStr = await callLLMJson(sys, usr, config, {
    temperature: 0.2,
    timeoutMs: 30000
  });
  const parsed = JSON.parse(jsonStr);
  const rawItems: Array<{
    index?: number;
    labelEs?: string;
    translationEs?: string;
    noteEs?: string;
  }> = Array.isArray(parsed.stanzas) ? parsed.stanzas : [];

  if (!rawItems.some((item) => (item?.translationEs || '').trim().length > 0)) {
    throw new Error('El proveedor de IA bloqueó o devolvió vacía la traducción de las estrofas. Prueba otro modelo en Ajustes IA.');
  }

  const uniqueTranslated = uniqueList.map((_, uIdx) => {
    const matched =
      rawItems.find((item) => item?.index === uIdx + 1) || rawItems[uIdx];
    return {
      labelEs: (matched?.labelEs || '').trim(),
      translationEs: (matched?.translationEs || '').trim(),
      noteEs: (matched?.noteEs || '').trim()
    };
  });

  return stanzasEn.map((originalEn, idx) => {
    const uIdx = stanzaToUniqueIdx[idx];
    const t = uniqueTranslated[uIdx];
    return {
      id: `ls-${idx + 1}`,
      labelEs: t?.labelEs || `Estrofa ${idx + 1}`,
      originalEn,
      translationEs: t?.translationEs || '',
      noteEs: t?.noteEs || ''
    };
  });
}

export async function loadAndTranslateLyricsForSession(
  mediaTitle: string,
  existingStanzas?: MediaLyricStanza[]
): Promise<MediaLyricStanza[]> {
  if (existingStanzas && existingStanzas.length > 0) {
    return translateSongStanzasWithAI(
      mediaTitle,
      existingStanzas.map((s) => s.originalEn)
    );
  }
  const song = await fetchOnlineSongLyrics(mediaTitle);
  if (!song || !song.plainLyrics.trim()) {
    throw new Error(
      'No se encontró la letra en LRCLIB para esta canción. Usa "¿La IA ha fallado en la letra o sentido? Corregir aquí" para pegarla manualmente.'
    );
  }
  const stanzas = splitLyricsIntoStanzas(song.plainLyrics.slice(0, 8000));
  return translateSongStanzasWithAI(mediaTitle, stanzas);
}

const LYRIC_STOP_WORDS = new Set([
  'a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'for', 'and', 'or', 'my', 'your', 'me', 'you', 'it', 'is', 'be'
]);

function normalizeLyricTokenText(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isLikelyPastedLyrics(notes?: string): boolean {
  if (!notes) return false;
  const trimmed = notes.trim();
  if (trimmed.length >= 120) return true;
  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  return lines.length >= 3;
}

export function isWordPresentInLyrics(wordEn: string, lyrics: string): boolean {
  const normWord = normalizeLyricTokenText(wordEn);
  const normLyrics = normalizeLyricTokenText(lyrics);
  if (!normWord || !normLyrics) return false;

  if (normLyrics.includes(normWord)) return true;

  const noApostropheWord = normWord.replace(/'/g, '');
  const noApostropheLyrics = normLyrics.replace(/'/g, '');
  if (noApostropheWord && noApostropheLyrics.includes(noApostropheWord)) return true;

  const rawTokens = noApostropheWord.split(' ').filter(Boolean);
  const contentTokens =
    rawTokens.length > 1
      ? rawTokens.filter((t) => !LYRIC_STOP_WORDS.has(t) && t.length >= 2)
      : rawTokens;
  if (contentTokens.length === 0) return false;

  const lyricWords = noApostropheLyrics.split(' ').filter(Boolean);
  return contentTokens.every((tok) => {
    const stem = tok.slice(0, Math.max(3, tok.length - 2));
    return lyricWords.some((lw) => lw === tok || lw.startsWith(stem));
  });
}

export async function generateMediaAnalysisWithAI(
  mediaTitle: string,
  mediaType: 'series' | 'movie' | 'song',
  episodeOrPart: string,
  userNotes?: string,
  prefetchedEpisodeData?: TVEpisodeInfo | null,
  prefetchedSongLyrics?: SongLyricsInfo | null
): Promise<MediaAnalysisSession> {
  const config = getAIConfig();

  // Si es una serie de TV y no se proporcionó data previa, consultar la base de datos de TV en vivo
  let onlineEpisode: TVEpisodeInfo | null = prefetchedEpisodeData || null;
  if (!onlineEpisode && mediaType === 'series') {
    try {
      onlineEpisode = await fetchOnlineEpisodeData(mediaTitle, episodeOrPart);
    } catch {
      // Ignorar fallos de red en la consulta auxiliar
    }
  }

  // Si es una canción y el usuario no pegó la letra completa ni hay letra precargada, buscar en LRCLIB
  const userPastedLyrics = mediaType === 'song' && isLikelyPastedLyrics(userNotes);
  let onlineSong: SongLyricsInfo | null = prefetchedSongLyrics || null;
  if (mediaType === 'song' && !onlineSong && !userPastedLyrics) {
    try {
      onlineSong = await fetchOnlineSongLyrics(mediaTitle);
    } catch {
      // Ignorar fallos de red en la consulta auxiliar
    }
  }

  const fullSongLyricsText =
    mediaType === 'song'
      ? onlineSong?.plainLyrics
        ? onlineSong.plainLyrics.slice(0, 8000)
        : userPastedLyrics
        ? userNotes!.trim().slice(0, 8000)
        : ''
      : '';
  const verifiedLyricsText = fullSongLyricsText.slice(0, 6000);

  const shouldUseWebSearch = !verifiedLyricsText && !onlineEpisode && !userNotes?.trim();

  const mediaLabel =
    mediaType === 'series'
      ? 'TV series episode'
      : mediaType === 'movie'
      ? 'movie / film'
      : 'song / music track';

  const groundingBlock = onlineEpisode
    ? `
=== VERIFIED OFFICIAL EPISODE DATA (From Live TV Database) ===
Show: "${onlineEpisode.showName}"
Episode: Season ${onlineEpisode.season}, Episode ${onlineEpisode.number} — "${onlineEpisode.episodeName}"
Official Synopsis: "${onlineEpisode.summary}"
Air date: ${onlineEpisode.airdate || 'Recent'}
MANDATORY: You MUST translate and adapt this official synopsis into Spanish for "synopsisEs" and base your questions and vocabulary directly on this confirmed plot, characters, and events!
`
    : verifiedLyricsText
    ? `
=== VERIFIED SONG LYRICS ${onlineSong ? `(LRCLIB: "${onlineSong.trackName}" by ${onlineSong.artistName})` : '(Provided by user)'} ===
"""
${verifiedLyricsText}
"""
MANDATORY LYRIC GROUNDING RULES (ZERO HALLUCINATIONS):
1. Base "synopsisEs" STRICTLY on what these exact lyrics actually say, mean, and express. NEVER invent metaphors or themes based on words in the song title!
2. EVERY single item in "words" MUST appear verbatim (or inflected) inside the lyrics above. NEVER invent words that are not in the lyrics.
3. For each word, "sceneContextEn" MUST quote the exact lyric line(s) from above where that word appears.
4. All 3 "questions" MUST be grounded in what these lyrics actually say, the situation/emotion they describe, or the student's reaction to them.
`
    : '';

  const antiHallucinationRules =
    mediaType === 'song'
      ? `
CRITICAL RULES FOR SONGS AGAINST HALLUCINATIONS:
1. NEVER GUESS A SONG'S MEANING FROM WORDS IN ITS TITLE:
   - Song titles are often metaphors, inside references, or aesthetics (e.g. a song with flower/color words in the title may actually be about desire, heartbreak, loyalty, nightlife, or street life).
   - If VERIFIED SONG LYRICS are provided above, follow them 100% strictly.
   - If NO verified lyrics are provided above:
     * If you have web search available, search and verify the real lyrics of "${mediaTitle}" first.
     * If you do NOT have verified lyrics and are NOT 100% certain of the real lyrics, DO NOT fabricate lyric lines, themes, or vocabulary. Set "synopsisEs" to an honest note in Spanish explaining that the exact lyrics of "${mediaTitle}" could not be verified automatically and advising the user to paste the lyrics in "Corregir aquí", and keep vocabulary strictly limited to expressions you are genuinely certain appear in the track (or common music-listening vocabulary clearly labelled).
2. STRICTLY HONOR USER CORRECTIONS & PASTED LYRICS:
   - If the user pasted lyrics or corrected the meaning, follow the user's text 100%.`
      : `
CRITICAL RULES AGAINST REFUSALS & HALLUCINATIONS:
1. STRICT ZERO-TOLERANCE PROHIBITION ON REFUSALS:
   - NEVER EVER reply with refusal text like "Lo siento, no dispongo de información...", "No tengo datos sobre este episodio...", "I do not have enough information...", or "As an AI, I cannot...".
   - The user is using this app to study English. A refusal is a fatal bug in the user experience.
   - If the season or episode is brand new, very recent, or not in your pre-training memory:
     * If VERIFIED OFFICIAL EPISODE DATA is provided above, USE IT 100%.
     * If NO verified data was found and the user provided no notes, use web search if available; otherwise, use the authentic universe, core characters, themes, and conflicts of "${mediaTitle}" to generate a realistic, immersive scenario in Spanish, and extract authentic colloquial/street English words and questions fitting that world.

2. DISTINGUISH ADAPTATIONS CAREFULLY:
   - "The Gentlemen" Netflix TV series (Guy Ritchie): Stars Eddie Horniman (Duke of Halstead / Theo James), Susie Glass (Kaya Scodelario), Bobby Glass (Ray Winstone), Freddy Horniman (Daniel Ings), Geoff Seacombe (Vinnie Jones).
     * Season 1: Eddie inherits the Halstead estate, uncovers the weed empire underneath, and pays off Freddy's debt.
     * Season 2: Eddie and Susie expand their criminal empire into Europe and Italy:
       - S2 Episode 1 ("The Road to Kingdom"): Eddie hosts a lavish, high-stakes shooting party at Halstead estate with Italian mafia figures and an Arab Sheikh to secure political peerage and international distribution.
       - S2 Episode 2 ("There's a Rat in the Kitchen"): Eddie travels to Milan alongside Susie Glass to strike a dangerous pact with Mafia boss Marco Moretti, while back in England Freddy deals with recovery and sudden betrayals.
     * CRITICAL: Do NOT confuse with the 2019 movie! Mickey Pearson (Matthew McConaughey) and Ray (Charlie Hunnam) are from the 2019 MOVIE, NOT the Netflix series! In the Netflix series the protagonists are always Eddie Horniman and Susie Glass.

3. STRICTLY HONOR USER CORRECTIONS:
   - If the user provides notes or corrections about what actually happened, your synopsis, vocabulary and questions MUST be 100% faithful to the user's notes and the real characters. Never invent imaginary plots when the user gave real details.`;

  const sys = `You are a native British English linguist and pop culture tutor.
The student is watching or listening to:
- Title: "${mediaTitle}"
- Media Type: ${mediaType} (${mediaLabel})
${
  mediaType === 'series'
    ? `- Episode / Season / Chapter: "${episodeOrPart}"`
    : mediaType === 'song'
    ? `- Artist / Scope: "${episodeOrPart || 'Canción completa'}"`
    : `- Scope: Full movie ("${episodeOrPart || 'Película completa'}")`
}
${userNotes && !userPastedLyrics ? `- Additional user notes / context: "${userNotes}"` : ''}
${groundingBlock}
${antiHallucinationRules}

4. AUTHENTIC UK / GENRE VOCABULARY:
   - Pick genuine slang, idioms or expressions from the real dialogue or lyrics of that work.

Generate a rich, authentic study session for this specific work.
You must provide:
1. "synopsisEs": A concise 2-3 sentence summary in Spanish of what happens in this episode/movie or what this song is actually about (its real tone, story, or message based on the lyrics).
2. "words": 6 to 8 UNCOMMON, colloquial, slang, idiomatic, phrasal verb, lyrical metaphor or distinctive English words/phrases actually used in this work. (Do NOT include basic A1/A2 words like "house", "car", "eat").
   For each word:
   - "id": "mw-1", "mw-2", etc.
   - "wordEn": English word, phrasal verb or idiom (if verified lyrics are provided, MUST appear in those lyrics!)
   - "pron": Phonetic guide in Spanish syllables with tildes (e.g. "kə-lét-ə-rəl", "gí-ser", "lé-və-ridzh")
   - "partOfSpeech": "noun" | "verb" | "adjective" | "expression" | "slang"
   - "acceptedMeaningsEs": array of accepted short Spanish meanings/translations the student might type (e.g. ["garantía", "aval", "fianza", "prenda"])
   - "primaryMeaningEs": clear definition in Spanish
   - "sceneContextEn": exact lyric line or sample sentence showing how it is used in context
   - "sceneContextEs": natural Spanish translation of that sentence
   - "explanationWhyEs": why it is used here, nuance or street usage
3. "questions": 3 EASYGOING, CONVERSATIONAL comprehension questions in everyday B1/B2 English — just like chatting casually with a friend who asks you about the show, movie, or song.
   STRICT RULES FOR QUESTIONS (VERY IMPORTANT):
   - Keep every question SHORT, CLEAR, and DOWN-TO-EARTH (max ~15 words in "questionEn").
   - Someone who just watched or listened to it must be able to answer effortlessly in 1–2 simple sentences.
   - Ask about clear main events, simple character feelings/actions, or (for songs) what the song actually talks about, its mood/story, or a casual personal opinion.
   - STRICTLY FORBIDDEN: NO academic or literary-criticism questions, NO comparative essays, NO complex or formal vocabulary (NEVER use words like "depiction", "villainy", "pivotal", "alter the traditional", "descent into", "portrayal", "subvert", "juxtaposition", "thematic").
   For each question:
   - "id": "mq-1", "mq-2", "mq-3"
   - "questionEn": Short, casual question in everyday English
   - "questionEs": Natural, casual translation in Spanish
   - "sceneHintEs": Friendly, concrete 1-line memory cue in plain Spanish (e.g. "Recuerda la escena del bar cuando..." o "Piensa en el estribillo...") — NO essay instructions
   - "sampleIdealAnswerEn": Short, natural 1–2 sentence conversational answer in everyday B1/B2 English
   - "targetGrammarHint": Simple grammar tip in Spanish (e.g. "Responde en 1 o 2 frases sencillas usando Past Simple" o "Usa Present Simple para hablar del mensaje")

Return ONLY valid JSON matching this structure.`;

  const usr =
    mediaType === 'series'
      ? `Generate episode analysis for "${mediaTitle}" - "${episodeOrPart}". Keep vocabulary interesting/colloquial, and keep the 3 questions super relaxed, short, and conversational (like a friend asking what happened).`
      : mediaType === 'movie'
      ? `Generate movie analysis for the film "${mediaTitle}". Keep vocabulary interesting/colloquial, and keep the 3 questions super relaxed, short, and conversational (like a friend asking what happened).`
      : `Generate song analysis for the song "${mediaTitle}". ${
          verifiedLyricsText
            ? 'Use ONLY the verified lyrics provided above for synopsisEs, words (exact terms from those lyrics + exact lyric lines in sceneContextEn), and questions.'
            : 'Verify the real lyrics before analyzing; never guess the meaning from words in the title.'
        } Keep the 3 questions super relaxed, short, and conversational.`;

  const llmResult = await callLLMJsonDetailed(sys, usr, config, {
    temperature: 0.2,
    useGoogleSearch: shouldUseWebSearch,
    timeoutMs: shouldUseWebSearch ? 32000 : 25000
  });
  const parsed = JSON.parse(llmResult.json);

  let cleanSynopsis = (parsed.synopsisEs || '').trim();
  const isRefusal = /no dispongo|no poseo|no tengo informaci[oó]n|lo siento|i do not have|cannot provide|sin informaci[oó]n/i.test(cleanSynopsis);

  if (mediaType === 'song') {
    if (!cleanSynopsis) {
      cleanSynopsis = verifiedLyricsText
        ? `Análisis de "${mediaTitle}" basado directamente en su letra real y expresiones principales.`
        : `No se pudo verificar automáticamente la letra exacta de "${mediaTitle}". Usa "Corregir aquí" para pegar la letra real o buscarla y evitar errores.`;
    }
  } else if (!cleanSynopsis || isRefusal) {
    if (onlineEpisode?.summary) {
      cleanSynopsis = `En "${onlineEpisode.episodeName}" (${onlineEpisode.showName} T${onlineEpisode.season}E${onlineEpisode.number}): ${onlineEpisode.summary}`;
    } else {
      const typeLabel = mediaType === 'series' ? 'Episodio ambientado' : 'Película ambientada';
      cleanSynopsis = `${typeLabel} en el universo de ${mediaTitle}, donde los personajes se enfrentan a intensas situaciones características de la trama.`;
    }
  }

  const mappedWords: MediaWordItem[] = Array.isArray(parsed.words)
    ? parsed.words.map((w: any, idx: number) => ({
        id: w.id || `mw-${idx + 1}`,
        wordEn: (w.wordEn || '').trim(),
        pron: w.pron || '',
        partOfSpeech: w.partOfSpeech || 'expression',
        acceptedMeaningsEs:
          Array.isArray(w.acceptedMeaningsEs) && w.acceptedMeaningsEs.length > 0
            ? w.acceptedMeaningsEs
            : [w.primaryMeaningEs || ''],
        primaryMeaningEs: w.primaryMeaningEs || '',
        sceneContextEn: w.sceneContextEn || '',
        sceneContextEs: w.sceneContextEs || '',
        explanationWhyEs: w.explanationWhyEs || ''
      }))
    : [];

  // Si tenemos letra verificada, descartar términos inventados que no existan en ella
  let finalWords = mappedWords;
  if (mediaType === 'song' && verifiedLyricsText && mappedWords.length > 0) {
    const verifiedWords = mappedWords.filter((w) => isWordPresentInLyrics(w.wordEn, verifiedLyricsText));
    if (verifiedWords.length >= 3) {
      finalWords = verifiedWords;
    }
  }

  let sourceStatus: MediaAnalysisSession['sourceStatus'] = 'unverified';
  let sourceLabel = 'Sin letra/ficha verificada';

  if (onlineSong) {
    sourceStatus = 'verified_lyrics';
    sourceLabel = `Letra real verificada (${onlineSong.trackName} — ${onlineSong.artistName})`;
  } else if (userPastedLyrics) {
    sourceStatus = 'user_lyrics';
    sourceLabel = 'Basado en la letra que pegaste';
  } else if (onlineEpisode) {
    sourceStatus = 'verified_tv';
    sourceLabel = `Ficha oficial TVMaze (S${onlineEpisode.season}E${onlineEpisode.number})`;
  } else if (llmResult.usedWebSearch) {
    sourceStatus = 'web_search';
    sourceLabel = 'Contrastado con búsqueda web de Gemini';
  } else if (userNotes?.trim()) {
    sourceStatus = 'user_lyrics';
    sourceLabel = 'Basado en tus notas';
  }

  // Si es canción con letra verificada, dividir en estrofas y traducir cada estrofa al español
  let lyricStanzas: MediaLyricStanza[] | undefined;
  if (mediaType === 'song' && fullSongLyricsText) {
    const rawStanzas = splitLyricsIntoStanzas(fullSongLyricsText);
    if (rawStanzas.length > 0) {
      try {
        lyricStanzas = await translateSongStanzasWithAI(mediaTitle, rawStanzas);
      } catch {
        // Fallback conservando la letra íntegra aunque falle la traducción (p. ej. límite 429)
        lyricStanzas = rawStanzas.map((originalEn, idx) => ({
          id: `ls-${idx + 1}`,
          labelEs: `Estrofa ${idx + 1}`,
          originalEn,
          translationEs: '',
          noteEs: ''
        }));
      }
    }
  }

  return {
    id: `media-session-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: Date.now(),
    mediaTitle,
    mediaType,
    episodeOrPart,
    synopsisEs: cleanSynopsis,
    words: finalWords,
    questions: Array.isArray(parsed.questions)
      ? parsed.questions.map((q: any, idx: number) => ({
          id: q.id || `mq-${idx + 1}`,
          questionEn: q.questionEn || '',
          questionEs: q.questionEs || '',
          sceneHintEs: q.sceneHintEs || '',
          sampleIdealAnswerEn: q.sampleIdealAnswerEn || '',
          targetGrammarHint:
            q.targetGrammarHint ||
            (mediaType === 'song'
              ? 'Responde en inglés usando expresiones de la canción.'
              : 'Escribe tu respuesta en inglés en pasado.')
        }))
      : [],
    ...(lyricStanzas ? { lyricStanzas } : {}),
    sourceStatus,
    sourceLabel
  };
}

export async function evaluateMediaQuestionAnswerWithAI(
  mediaTitle: string,
  episodeOrPart: string,
  questionEn: string,
  userAnswerEn: string,
  expectedContextEn: string
): Promise<OpenAnswerFeedback> {
  const config = getAIConfig();
  const sys = `You are a friendly, non-pedantic British English teacher correcting a student's casual answer about a TV show / movie / song.
Work/Title: "${mediaTitle}" (${episodeOrPart})
Question: "${questionEn}"
Reference Answer: "${expectedContextEn}"
Student's Answer in English: "${userAnswerEn}"

Evaluate the student's answer in an encouraging, practical way:
1. Is the content generally accurate or reasonable for this episode, movie, or song's meaning (or a valid personal opinion)? Do NOT expect a long academic essay—1 or 2 simple sentences are totally fine.
2. Correct clear grammar, spelling, tense, and vocabulary mistakes (ignore minor punctuation like missing commas or hyphens).
3. Provide a fair score from 1 to 10.
4. Provide a clean corrected version of the user's sentence.
5. Provide a natural everyday British English / B2 upgrade sentence (keep it conversational, not stiff/academic).
6. List all errors found: { wrong, right, whyEs }.
7. Provide encouraging and clear feedback in Spanish.

Return ONLY a valid JSON object:
{
  "isContentAccurate": true,
  "scoreOutOf10": 8,
  "correctedUserSentence": "Sentence without mistakes",
  "b2UpgradeSentence": "Natural native British phrasing",
  "feedbackEs": "Feedback en español claro",
  "errorsFound": [
    {
      "wrong": "word or phrase with error",
      "right": "correction",
      "whyEs": "explicación en español"
    }
  ]
}`;

  const usr = `Evaluate: "${userAnswerEn}" for question: "${questionEn}" in "${mediaTitle}" (${episodeOrPart})`;
  const jsonStr = await callLLMJson(sys, usr, config, { timeoutMs: 20000 });
  const parsed = JSON.parse(jsonStr);

  return {
    isContentAccurate: parsed.isContentAccurate ?? true,
    scoreOutOf10: parsed.scoreOutOf10 ?? 7,
    correctedUserSentence: parsed.correctedUserSentence || userAnswerEn,
    b2UpgradeSentence: parsed.b2UpgradeSentence || expectedContextEn,
    feedbackEs: parsed.feedbackEs || 'Respuesta revisada.',
    errorsFound: Array.isArray(parsed.errorsFound) ? parsed.errorsFound : []
  };
}

// Comparador semántico tolerante para traducciones al español
export function checkSpanishMeaningMatch(userInput: string, accepted: string[]): boolean {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[.,/#!$%^&*;:{}=\-_`~()?"'’]/g, '')
      .trim();

  const userNorm = norm(userInput);
  if (!userNorm) return false;

  return accepted.some((acc) => {
    const accNorm = norm(acc);
    if (!accNorm) return false;
    if (userNorm === accNorm) return true;
    if (userNorm.includes(accNorm) || accNorm.includes(userNorm)) return true;
    const userWords = userNorm.split(/\s+/).filter((w) => w.length > 2);
    const accWords = accNorm.split(/\s+/).filter((w) => w.length > 2);
    return userWords.some((uw) => accWords.includes(uw));
  });
}

// ==================== 4. WRITING PERSONAL CON FOCO EN ORTOGRAFÍA ====================

export interface AIWritingSpellingResult {
  scoreOutOf100: number;
  estimatedLevel: string;
  generalFeedbackEs: string;
  correctedVersionEn: string;
  naturalUpgradeEn: string;
  spellingMistakes: {
    wrong: string;
    right: string;
    ruleEs: string;
  }[];
  grammarCorrections: {
    original: string;
    correction: string;
    explanationEs: string;
  }[];
}

export async function evaluateWritingAndSpellingWithAI(
  userText: string,
  questionEn: string,
  targetLevel: 'B1' | 'B2'
): Promise<AIWritingSpellingResult> {
  const config = getAIConfig();
  const sys = `You are a supportive British English writing coach helping a Spanish speaker improve both natural expression and EXACT SPELLING.
CRITICAL RULE:
- Detect ALL real spelling mistakes in "spellingMistakes" (e.g. "nigth" -> "night", "cristmash" -> "Christmas", "writting" -> "writing", wrong double letters, silent letters like -ght, ie/ei swaps, missing letters, lowercase "i" -> "I"). Give a very short, memorable trick in Spanish in "ruleEs".
- Put grammar, verb tense, preposition, word-order, and false-friend corrections in "grammarCorrections" with a clear Spanish explanation.
- Do NOT invent mistakes when the text is correct.
Return ONLY valid JSON matching this exact shape:
{
  "scoreOutOf100": 80,
  "estimatedLevel": "B1+",
  "generalFeedbackEs": "Resumen directo y motivador en español (2-3 frases).",
  "correctedVersionEn": "The student's text with every spelling and grammar error fixed.",
  "naturalUpgradeEn": "A more natural B2 version keeping the student's ideas.",
  "spellingMistakes": [
    { "wrong": "nigth", "right": "night", "ruleEs": "En -ight siempre va G-H-T." }
  ],
  "grammarCorrections": [
    { "original": "I went to home", "correction": "I went home", "explanationEs": "Con home no se pone 'to'." }
  ]
}`;

  const usr = `Target Level: ${targetLevel}
Question asked to the student: "${questionEn}"
Student's written answer:
"""
${userText}
"""
Check every single word for spelling errors and grammar errors.`;

  const jsonStr = await callLLMJson(sys, usr, config, { timeoutMs: 20000 });
  const parsed = JSON.parse(jsonStr);

  const spellingMistakes = (Array.isArray(parsed.spellingMistakes) ? parsed.spellingMistakes : [])
    .filter(
      (item: { wrong?: string; right?: string }) =>
        typeof item?.wrong === 'string' &&
        typeof item?.right === 'string' &&
        item.wrong.trim().length > 0 &&
        item.right.trim().length > 0 &&
        item.wrong.trim() !== item.right.trim()
    )
    .map((item: { wrong: string; right: string; ruleEs?: string }) => ({
      wrong: item.wrong.trim(),
      right: item.right.trim(),
      ruleEs: item.ruleEs?.trim() || 'Revisa el orden exacto de las letras.'
    }));

  const grammarCorrections = (Array.isArray(parsed.grammarCorrections) ? parsed.grammarCorrections : [])
    .filter(
      (item: { original?: string; correction?: string }) =>
        typeof item?.original === 'string' &&
        typeof item?.correction === 'string' &&
        item.original.trim().length > 0 &&
        item.correction.trim().length > 0 &&
        item.original.trim() !== item.correction.trim()
    )
    .map((item: { original: string; correction: string; explanationEs?: string }) => ({
      original: item.original.trim(),
      correction: item.correction.trim(),
      explanationEs: item.explanationEs?.trim() || 'Forma más natural en inglés.'
    }));

  return {
    scoreOutOf100: typeof parsed.scoreOutOf100 === 'number' ? parsed.scoreOutOf100 : 78,
    estimatedLevel: parsed.estimatedLevel || targetLevel,
    generalFeedbackEs: parsed.generalFeedbackEs || 'Texto revisado correctamente.',
    correctedVersionEn: parsed.correctedVersionEn || userText,
    naturalUpgradeEn: parsed.naturalUpgradeEn || userText,
    spellingMistakes,
    grammarCorrections
  };
}
