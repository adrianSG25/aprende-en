interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speakEnglish(text: string, rate = 1): void {
  if (!isSpeechSynthesisSupported()) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    utterance.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const gbVoice = voices.find((v) => v.lang.toLowerCase() === 'en-gb');
    const enVoice = gbVoice ?? voices.find((v) => v.lang.toLowerCase().startsWith('en'));
    if (enVoice) utterance.voice = enVoice;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Algunos navegadores bloquean síntesis sin gesto de usuario
  }
}

export function isSpeechRecognitionSupported(): boolean {
  return getRecognitionCtor() !== null;
}

export function startEnglishSpeechRecognition(callbacks: {
  onInterim: (transcript: string) => void;
  onFinal: (transcript: string) => void;
  onError: (errorCode: string) => void;
  onEnd: () => void;
}): { stop: () => void } | null {
  const Ctor = getRecognitionCtor();
  if (!Ctor) return null;

  const recognition = new Ctor();
  recognition.lang = 'en-GB';
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 3;

  let finalText = '';

  recognition.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const res = event.results[i];
      const text = res[0]?.transcript ?? '';
      if (res.isFinal) {
        finalText += (finalText ? ' ' : '') + text;
      } else {
        interim += text;
      }
    }
    if (interim) callbacks.onInterim(interim.trim());
    if (finalText) callbacks.onFinal(finalText.trim());
  };

  recognition.onerror = (event) => {
    callbacks.onError(event.error);
  };

  recognition.onend = () => {
    callbacks.onEnd();
  };

  recognition.start();
  return {
    stop: () => {
      try {
        recognition.stop();
      } catch {
        // Ignorar si ya está parado
      }
    }
  };
}

const CONTRACTION_EXPANSIONS: [RegExp, string][] = [
  [/\bi'?m\b/g, 'i am'],
  [/\bi'?ve\b/g, 'i have'],
  [/\bi'?ll\b/g, 'i will'],
  [/\bi'?d\b/g, 'i would'],
  [/\bdon'?t\b/g, 'do not'],
  [/\bdoesn'?t\b/g, 'does not'],
  [/\bdidn'?t\b/g, 'did not'],
  [/\bwon'?t\b/g, 'will not'],
  [/\bwouldn'?t\b/g, 'would not'],
  [/\bcouldn'?t\b/g, 'could not'],
  [/\bshouldn'?t\b/g, 'should not'],
  [/\bcan'?t\b/g, 'cannot'],
  [/\bhaven'?t\b/g, 'have not'],
  [/\bhasn'?t\b/g, 'has not'],
  [/\bhadn'?t\b/g, 'had not'],
  [/\bisn'?t\b/g, 'is not'],
  [/\baren'?t\b/g, 'are not'],
  [/\bwasn'?t\b/g, 'was not'],
  [/\bweren'?t\b/g, 'were not'],
  [/\bit'?s\b/g, 'it is'],
  [/\bthat'?s\b/g, 'that is'],
  [/\bthere'?s\b/g, 'there is'],
  [/\bwe'?re\b/g, 'we are'],
  [/\bthey'?re\b/g, 'they are'],
  [/\byou'?re\b/g, 'you are']
];

function normalizeForSpeech(text: string): string {
  let out = text
    .toLowerCase()
    .replace(/[.,!?;:"()—–-]/g, ' ')
    .replace(/’/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  for (const [pattern, replacement] of CONTRACTION_EXPANSIONS) {
    out = out.replace(pattern, replacement);
  }
  return out.replace(/'/g, '').replace(/\s+/g, ' ').trim();
}

export function evaluateSpokenMatch(
  transcript: string,
  expected: string
): {
  passed: boolean;
  ratio: number;
  words: { word: string; matched: boolean }[];
} {
  const spokenSet = new Set(normalizeForSpeech(transcript).split(' ').filter(Boolean));
  const rawExpected = expected.trim().split(/\s+/).filter(Boolean);

  if (rawExpected.length === 0) {
    return { passed: false, ratio: 0, words: [] };
  }

  let matchedCount = 0;
  const words = rawExpected.map((raw) => {
    const tokens = normalizeForSpeech(raw).split(' ').filter(Boolean);
    const matched = tokens.length > 0 && tokens.every((tok) => spokenSet.has(tok));
    if (matched) matchedCount += 1;
    return { word: raw, matched };
  });

  const ratio = matchedCount / rawExpected.length;
  return {
    passed: ratio >= 0.72,
    ratio,
    words
  };
}
