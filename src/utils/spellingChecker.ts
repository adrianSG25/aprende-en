import { SPELLING_TRAP_ITEMS } from '../data/writingPracticeData';

export interface LocalSpellingIssue {
  index: number;
  length: number;
  wrong: string;
  right: string;
  ruleEs: string;
  severity: 'spelling' | 'apostrophe';
}

const EXTRA_MISSPELLINGS: Record<string, { right: string; ruleEs: string }> = {
  teh: { right: 'the', ruleEs: 'Error de tecleo: orden correcto T-H-E.' },
  hte: { right: 'the', ruleEs: 'Error de tecleo: orden correcto T-H-E.' },
  waht: { right: 'what', ruleEs: 'Orden correcto: W-H-A-T.' },
  taht: { right: 'that', ruleEs: 'Orden correcto: T-H-A-T.' },
  wiht: { right: 'with', ruleEs: 'Orden correcto: W-I-T-H.' },
  whith: { right: 'with', ruleEs: 'No lleva H después de la W: with.' },
  yesteday: { right: 'yesterday', ruleEs: 'Falta la R: yes-te-R-day.' },
  yestrday: { right: 'yesterday', ruleEs: 'Falta la E: yest-E-rday.' },
  yestarday: { right: 'yesterday', ruleEs: 'Va con E, no A: yest-E-rday.' },
  mornign: { right: 'morning', ruleEs: 'Acaba en -ING: morn-ING.' },
  famiyl: { right: 'family', ruleEs: 'Acaba en -LY: fami-LY.' },
  familiy: { right: 'family', ruleEs: 'No lleva I extra antes de la Y: fami-ly.' },
  childhod: { right: 'childhood', ruleEs: 'Lleva doble O: child-hOOd.' },
  holydays: { right: 'holidays', ruleEs: 'Se escribe con I, no Y: hol-I-days.' },
  holyday: { right: 'holiday', ruleEs: 'Se escribe con I, no Y: hol-I-day.' },
  freinds: { right: 'friends', ruleEs: 'I antes de E: fri-ENDS.' },
  studing: { right: 'studying', ruleEs: 'Mantiene la Y antes de -ing: stud-Y-ing.' },
  studyng: { right: 'studying', ruleEs: 'Lleva -YING al final: study-ing.' },
  tryed: { right: 'tried', ruleEs: 'Consonante + Y pasa a -IED: tr-IED.' },
  cryed: { right: 'cried', ruleEs: 'Consonante + Y pasa a -IED: cr-IED.' },
  stoped: { right: 'stopped', ruleEs: 'Dobla la P al añadir -ed: sto-PP-ed.' },
  runing: { right: 'running', ruleEs: 'Dobla la N antes de -ing: ru-NN-ing.' },
  swiming: { right: 'swimming', ruleEs: 'Dobla la M antes de -ing: swi-MM-ing.' },
  geting: { right: 'getting', ruleEs: 'Dobla la T antes de -ing: ge-TT-ing.' },
  siting: { right: 'sitting', ruleEs: 'Dobla la T antes de -ing: si-TT-ing.' },
  hapened: { right: 'happened', ruleEs: 'Lleva dos P: ha-PP-ened.' },
  happenned: { right: 'happened', ruleEs: 'Dos P, pero una sola N: ha-PP-e-N-ed.' },
  childrens: { right: 'children', ruleEs: '"Children" ya es plural (nunca con S).' },
  peoples: { right: 'people', ruleEs: '"People" ya es plural para gente en general.' },
  informations: { right: 'information', ruleEs: 'Es incontable: nunca lleva S.' },
  advices: { right: 'advice', ruleEs: 'Es incontable (usa "some advice" o "a piece of advice").' },
  homeworks: { right: 'homework', ruleEs: 'Es incontable: sin S final.' },
  cristmas: { right: 'Christmas', ruleEs: 'Lleva H después de la C y T muda: CHristmas.' },
  chrismast: { right: 'Christmas', ruleEs: 'No lleva T final: Christmas.' },
  chistmas: { right: 'Christmas', ruleEs: 'Falta la R: ChRistmas.' },
  christmass: { right: 'Christmas', ruleEs: 'Solo una S al final: Christma-S.' },
  xmas: { right: 'Christmas', ruleEs: 'En writing formal/B1–B2 escribe Christmas completo.' },
  nite: { right: 'night', ruleEs: 'Forma correcta estándar: n-IGH-t.' },
  writting: { right: 'writing', ruleEs: 'Solo una T: wri-T-ing.' },
  writed: { right: 'wrote', ruleEs: 'Verbo irregular: write → wrote → written.' },
  goed: { right: 'went', ruleEs: 'Verbo irregular: go → went → gone.' },
  buyed: { right: 'bought', ruleEs: 'Verbo irregular: buy → bought (G-H-T).' },
  thinked: { right: 'thought', ruleEs: 'Verbo irregular: think → thought (G-H-T).' },
  taked: { right: 'took', ruleEs: 'Verbo irregular: take → took → taken.' },
  catched: { right: 'caught', ruleEs: 'Verbo irregular: catch → caught (G-H-T).' },
  bougth: { right: 'bought', ruleEs: 'Orden correcto: -GHT (no -GTH).' },
  brougth: { right: 'brought', ruleEs: 'Orden correcto: -GHT (no -GTH).' },
  figth: { right: 'fight', ruleEs: 'Orden correcto: -IGHT (G-H-T).' },
  rigth: { right: 'right', ruleEs: 'Orden correcto: -IGHT (G-H-T).' },
  ligth: { right: 'light', ruleEs: 'Orden correcto: -IGHT (G-H-T).' },
  migth: { right: 'might', ruleEs: 'Orden correcto: -IGHT (G-H-T).' },
  sigth: { right: 'sight', ruleEs: 'Orden correcto: -IGHT (G-H-T).' },
  straigth: { right: 'straight', ruleEs: 'Orden correcto: -GHT (G-H-T).' },
  weigt: { right: 'weight', ruleEs: 'Falta la H antes de la T: weiGHT.' },
  tommorow: { right: 'tomorrow', ruleEs: 'Una M y dos R: to-M-o-RR-ow.' },
  tomorow: { right: 'tomorrow', ruleEs: 'Falta una R: tomo-RR-ow.' },
  recive: { right: 'receive', ruleEs: 'Tras C va E-I: rec-EI-ve.' },
  beacause: { right: 'because', ruleEs: 'No lleva A antes de la C: b-EC-ause.' },
  beause: { right: 'because', ruleEs: 'Falta la C: be-C-ause.' },
  bcs: { right: 'because', ruleEs: 'En writing escribe because completo.' },
  wich: { right: 'which', ruleEs: 'Lleva H tras W: w-H-ich.' },
  wher: { right: 'where', ruleEs: 'Falta la E final: wher-E.' },
  ther: { right: 'there', ruleEs: 'Falta la E final: ther-E.' },
  thier: { right: 'their', ruleEs: 'E antes de I: th-EI-r.' },
  realy: { right: 'really', ruleEs: 'Real + ly = dos L: rea-LL-y.' },
  funtion: { right: 'function', ruleEs: 'Falta la C: fun-C-tion.' },
  conection: { right: 'connection', ruleEs: 'Lleva dos N: co-NN-ection.' },
  succes: { right: 'success', ruleEs: 'Dos C y dos S: su-CC-e-SS.' },
  succesful: { right: 'successful', ruleEs: 'Dos C, dos S y una sola L al final.' },
  immediatly: { right: 'immediately', ruleEs: 'Conserva la E antes de -ly: immediat-E-ly.' },
  completly: { right: 'completely', ruleEs: 'Conserva la E antes de -ly: complet-E-ly.' },
  probaly: { right: 'probably', ruleEs: 'Falta la B: pro-B-ably.' },
  probally: { right: 'probably', ruleEs: 'Se escribe pro-BA-B-ly.' },
  diffcult: { right: 'difficult', ruleEs: 'Falta la I: diff-I-cult.' },
  dificult: { right: 'difficult', ruleEs: 'Lleva dos F: di-FF-icult.' },
  exellent: { right: 'excellent', ruleEs: 'Lleva C después de la X: ex-C-ellent.' },
  beautifull: { right: 'beautiful', ruleEs: 'Una sola L al final: beautifu-L.' },
  favorit: { right: 'favourite', ruleEs: 'En inglés británico: fav-OU-rit-E.' },
  happend: { right: 'happened', ruleEs: 'Acaba en -ENED: happen-ED.' },
  remeber: { right: 'remember', ruleEs: 'Falta la M: re-M-ember.' },
  remmember: { right: 'remember', ruleEs: 'Solo una M en cada sitio: re-M-e-M-ber.' },
  togheter: { right: 'together', ruleEs: 'La H va después de la T: toge-TH-er.' },
  togeher: { right: 'together', ruleEs: 'Falta la T: toge-T-her.' },
  anothers: { right: 'another', ruleEs: '"Another" es singular; no lleva S.' },
  alway: { right: 'always', ruleEs: 'Siempre termina en S: alway-S.' },
  becouse: { right: 'because', ruleEs: 'Va con A-U, no O-U: bec-AU-se.' },
  evry: { right: 'every', ruleEs: 'Falta la E central: ev-E-ry.' },
  everytime: { right: 'every time', ruleEs: 'Se escribe separado en dos palabras: every time.' },
  alot: { right: 'a lot', ruleEs: 'Siempre en dos palabras: a lot.' },
  engish: { right: 'English', ruleEs: 'Falta la L y va con mayúscula: EngLish.' },
  english: { right: 'English', ruleEs: 'Los idiomas y nacionalidades siempre van con mayúscula.' },
  spanish: { right: 'Spanish', ruleEs: 'Los idiomas y nacionalidades siempre van con mayúscula.' },
  monday: { right: 'Monday', ruleEs: 'Los días de la semana siempre van con mayúscula.' },
  tuesday: { right: 'Tuesday', ruleEs: 'Los días de la semana siempre van con mayúscula.' },
  wednesday: { right: 'Wednesday', ruleEs: 'Los días de la semana siempre van con mayúscula.' },
  thursday: { right: 'Thursday', ruleEs: 'Los días de la semana siempre van con mayúscula.' },
  friday: { right: 'Friday', ruleEs: 'Los días de la semana siempre van con mayúscula.' },
  saturday: { right: 'Saturday', ruleEs: 'Los días de la semana siempre van con mayúscula.' },
  sunday: { right: 'Sunday', ruleEs: 'Los días de la semana siempre van con mayúscula.' }
};

const MISSING_APOSTROPHES: Record<string, { right: string; ruleEs: string }> = {
  im: { right: "I'm", ruleEs: 'Contracción de I am: lleva mayúscula y apóstrofo.' },
  ive: { right: "I've", ruleEs: 'Contracción de I have: lleva mayúscula y apóstrofo.' },
  dont: { right: "don't", ruleEs: "Falta el apóstrofo en don't (do not)." },
  didnt: { right: "didn't", ruleEs: "Falta el apóstrofo en didn't (did not)." },
  cant: { right: "can't", ruleEs: "Falta el apóstrofo en can't (cannot)." },
  wont: { right: "won't", ruleEs: "Falta el apóstrofo en won't (will not)." },
  wasnt: { right: "wasn't", ruleEs: "Falta el apóstrofo en wasn't (was not)." },
  werent: { right: "weren't", ruleEs: "Falta el apóstrofo en weren't (were not)." },
  havent: { right: "haven't", ruleEs: "Falta el apóstrofo en haven't (have not)." },
  hasnt: { right: "hasn't", ruleEs: "Falta el apóstrofo en hasn't (has not)." },
  wouldnt: { right: "wouldn't", ruleEs: "Falta el apóstrofo en wouldn't (would not)." },
  couldnt: { right: "couldn't", ruleEs: "Falta el apóstrofo en couldn't (could not)." },
  shouldnt: { right: "shouldn't", ruleEs: "Falta el apóstrofo en shouldn't (should not)." },
  isnt: { right: "isn't", ruleEs: "Falta el apóstrofo en isn't (is not)." },
  arent: { right: "aren't", ruleEs: "Falta el apóstrofo en aren't (are not)." },
  thats: { right: "that's", ruleEs: "Falta el apóstrofo en that's (that is)." },
  whats: { right: "what's", ruleEs: "Falta el apóstrofo en what's (what is)." }
};

// Construir mapa único desde las variantes trampa de SPELLING_TRAP_ITEMS + diccionario extra
// (evita sobrescribir palabras inglesas válidas como "quiet"/"quite" en el par opuesto)
const AMBIGUOUS_VALID_WORDS = new Set(['quiet', 'quite']);

export const COMMON_MISSPELLINGS: Record<string, { right: string; ruleEs: string }> = (() => {
  const map: Record<string, { right: string; ruleEs: string }> = {};
  for (const item of SPELLING_TRAP_ITEMS) {
    for (const variant of item.wrongVariants) {
      const key = variant.toLowerCase();
      if (key === item.word.toLowerCase()) continue;
      if (AMBIGUOUS_VALID_WORDS.has(key)) continue;
      if (!map[key]) {
        map[key] = { right: item.word, ruleEs: item.ruleEs };
      }
    }
  }
  for (const [wrong, fix] of Object.entries(EXTRA_MISSPELLINGS)) {
    if (!map[wrong]) {
      map[wrong] = fix;
    }
  }
  return map;
})();

const CAPITALIZATION_ONLY = new Set([
  'english',
  'spanish',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday'
]);

export function scanLocalSpelling(text: string): LocalSpellingIssue[] {
  const issues: LocalSpellingIssue[] = [];
  const regex = /\b[A-Za-z']+\b/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const token = match[0];
    const lower = token.toLowerCase();

    if (token === 'i') {
      issues.push({
        index: match.index,
        length: token.length,
        wrong: token,
        right: 'I',
        ruleEs: 'El pronombre "I" en inglés siempre se escribe en mayúscula.',
        severity: 'spelling'
      });
      continue;
    }

    if (CAPITALIZATION_ONLY.has(lower)) {
      const expected = EXTRA_MISSPELLINGS[lower].right;
      if (token !== expected) {
        issues.push({
          index: match.index,
          length: token.length,
          wrong: token,
          right: expected,
          ruleEs: EXTRA_MISSPELLINGS[lower].ruleEs,
          severity: 'spelling'
        });
      }
      continue;
    }

    const hit = COMMON_MISSPELLINGS[lower];
    if (hit) {
      issues.push({
        index: match.index,
        length: token.length,
        wrong: token,
        right: hit.right,
        ruleEs: hit.ruleEs,
        severity: 'spelling'
      });
      continue;
    }

    const aposHit = MISSING_APOSTROPHES[lower];
    if (aposHit) {
      issues.push({
        index: match.index,
        length: token.length,
        wrong: token,
        right: aposHit.right,
        ruleEs: aposHit.ruleEs,
        severity: 'apostrophe'
      });
    }
  }

  return issues;
}

export function diffWordLetters(
  typed: string,
  expected: string
): { char: string; ok: boolean }[] {
  const cleanTyped = typed.trim();
  const cleanExpected = expected.trim();
  const result: { char: string; ok: boolean }[] = [];
  const maxLen = Math.max(cleanTyped.length, cleanExpected.length);

  for (let i = 0; i < maxLen; i++) {
    const expChar = cleanExpected[i] ?? '';
    const typChar = cleanTyped[i] ?? '';
    if (!expChar) {
      result.push({ char: typChar, ok: false });
    } else if (typChar.toLowerCase() === expChar.toLowerCase()) {
      result.push({ char: expChar, ok: true });
    } else {
      result.push({ char: expChar, ok: false });
    }
  }

  return result;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}
