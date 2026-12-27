export type DictionaryLevel = 'A2' | 'B1' | 'B2';

export interface DictionaryWord {
  id: string;
  es: string;
  en: string;
  acceptedAnswers: string[];
  pron: string;
  category: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective' | 'connector' | 'expression';
  level?: DictionaryLevel;
  exampleEn: string;
  exampleEs: string;
}

export function getDictionaryWordLevel(word: DictionaryWord): DictionaryLevel {
  return word.level ?? 'B1';
}

export const DICTIONARY_CATEGORIES: {
  id: string;
  label: string;
  icon: string;
  color: string;
  description: string;
}[] = [
  {
    id: 'top50',
    label: 'Top 50 Palabras Más Usadas',
    icon: '🌟',
    color: 'amber',
    description: 'Las 50 palabras más frecuentes que representan más del 50% de todo el inglés hablado.'
  },
  {
    id: 'past_verbs',
    label: 'Verbos en Pasado',
    icon: '⏮️',
    color: 'rose',
    description: 'Verbos irregulares y regulares en pasado (went, saw, took, thought...) con fonética y ejemplos.'
  },
  {
    id: 'verbs',
    label: 'Verbos Cotidianos Clave',
    icon: '⚡',
    color: 'emerald',
    description: 'Los verbos esenciales de acción para desenvolverte en cualquier conversación diaria.'
  },
  {
    id: 'core_concepts',
    label: 'Conceptos Imprescindibles (Knowledge, etc.)',
    icon: '🧠',
    color: 'indigo',
    description: 'Sustantivos y conceptos clave que necesitas dominar para hablar con precisión.'
  },
  {
    id: 'connectors',
    label: 'Conectores y Enlaces',
    icon: '🔗',
    color: 'purple',
    description: 'Palabras para unir frases y sonar natural (although, instead of, because of...).'
  },
  {
    id: 'uk_life',
    label: 'Vida Cotidiana en UK',
    icon: '🇬🇧',
    color: 'sky',
    description: 'Palabras del día a día en Reino Unido: piso, facturas, casero, cola, etc.'
  }
];

const BASE_DICTIONARY_WORDS: DictionaryWord[] = [
  // ==================== TOP 50 PALABRAS MÁS USADAS ====================
  {
    id: 'w-top-1',
    es: 'tiempo / vez',
    en: 'time',
    acceptedAnswers: ['time'],
    pron: 'táim',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'Do you have time for a quick coffee?',
    exampleEs: '¿Tienes tiempo para un café rápido?'
  },
  {
    id: 'w-top-2',
    es: 'año',
    en: 'year',
    acceptedAnswers: ['year'],
    pron: 'yíer',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'I have lived in the UK for one year.',
    exampleEs: 'He vivido en el Reino Unido durante un año.'
  },
  {
    id: 'w-top-3',
    es: 'gente / personas',
    en: 'people',
    acceptedAnswers: ['people'],
    pron: 'pí-pol',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'People are very polite here.',
    exampleEs: 'La gente es muy educada aquí.'
  },
  {
    id: 'w-top-4',
    es: 'camino / forma / manera',
    en: 'way',
    acceptedAnswers: ['way'],
    pron: 'uéi',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'Is this the right way to the station?',
    exampleEs: '¿Es este el camino correcto a la estación?'
  },
  {
    id: 'w-top-5',
    es: 'día',
    en: 'day',
    acceptedAnswers: ['day'],
    pron: 'déi',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'Have a lovely day!',
    exampleEs: '¡Que tengas un buen día!'
  },
  {
    id: 'w-top-6',
    es: 'cosa',
    en: 'thing',
    acceptedAnswers: ['thing'],
    pron: 'zíng',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'That is the best thing you could do.',
    exampleEs: 'Eso es lo mejor que podías hacer.'
  },
  {
    id: 'w-top-7',
    es: 'hombre / tipo',
    en: 'man',
    acceptedAnswers: ['man', 'guy'],
    pron: 'mán',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'The man at the counter was very helpful.',
    exampleEs: 'El hombre del mostrador fue muy amable.'
  },
  {
    id: 'w-top-8',
    es: 'mundo',
    en: 'world',
    acceptedAnswers: ['world'],
    pron: 'uérld',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'London is a very multicultural world.',
    exampleEs: 'Londres es un mundo muy multicultural.'
  },
  {
    id: 'w-top-9',
    es: 'vida',
    en: 'life',
    acceptedAnswers: ['life'],
    pron: 'láif',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'Everyday life in London is fast.',
    exampleEs: 'La vida cotidiana en Londres es rápida.'
  },
  {
    id: 'w-top-10',
    es: 'mano',
    en: 'hand',
    acceptedAnswers: ['hand'],
    pron: 'jánd',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'Can you give me a hand with this?',
    exampleEs: '¿Me puedes echar una mano con esto?'
  },
  {
    id: 'w-top-11',
    es: 'parte',
    en: 'part',
    acceptedAnswers: ['part'],
    pron: 'párt',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'Which part of town do you live in?',
    exampleEs: '¿En qué parte de la ciudad vives?'
  },
  {
    id: 'w-top-12',
    es: 'niño / hijo',
    en: 'child',
    acceptedAnswers: ['child', 'kid'],
    pron: 'cháild',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'The child is playing in the park.',
    exampleEs: 'El niño está jugando en el parque.'
  },
  {
    id: 'w-top-13',
    es: 'ojo',
    en: 'eye',
    acceptedAnswers: ['eye'],
    pron: 'ái',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'Keep an eye on my bag for a second.',
    exampleEs: 'Échale un ojo a mi mochila un segundo.'
  },
  {
    id: 'w-top-14',
    es: 'mujer',
    en: 'woman',
    acceptedAnswers: ['woman'],
    pron: 'uú-man',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'A woman showed me where to get off.',
    exampleEs: 'Una mujer me indicó dónde bajarme.'
  },
  {
    id: 'w-top-15',
    es: 'lugar / sitio',
    en: 'place',
    acceptedAnswers: ['place'],
    pron: 'pléis',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'This cafe is a lovely place.',
    exampleEs: 'Esta cafetería es un sitio encantador.'
  },
  {
    id: 'w-top-16',
    es: 'trabajo / curro',
    en: 'work',
    acceptedAnswers: ['work', 'job'],
    pron: 'uórk',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'I start work at nine in the morning.',
    exampleEs: 'Empiezo a trabajar a las nueve de la mañana.'
  },
  {
    id: 'w-top-17',
    es: 'semana',
    en: 'week',
    acceptedAnswers: ['week'],
    pron: 'uík',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'See you next week, mate!',
    exampleEs: '¡Nos vemos la semana que viene, colega!'
  },
  {
    id: 'w-top-18',
    es: 'caso / situación',
    en: 'case',
    acceptedAnswers: ['case'],
    pron: 'kéis',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'In that case, we can go tomorrow.',
    exampleEs: 'En ese caso, podemos ir mañana.'
  },
  {
    id: 'w-top-19',
    es: 'punto / tema',
    en: 'point',
    acceptedAnswers: ['point'],
    pron: 'póint',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'Fair point, I agree with you.',
    exampleEs: 'Buen punto, estoy de acuerdo contigo.'
  },
  {
    id: 'w-top-20',
    es: 'gobierno',
    en: 'government',
    acceptedAnswers: ['government'],
    pron: 'gá-vern-ment',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'The local government announced new rules.',
    exampleEs: 'El gobierno local anunció nuevas normas.'
  },
  {
    id: 'w-top-21',
    es: 'empresa / compañía',
    en: 'company',
    acceptedAnswers: ['company'],
    pron: 'kám-pa-ni',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'He works for an IT company.',
    exampleEs: 'Trabaja para una empresa de informática.'
  },
  {
    id: 'w-top-22',
    es: 'número',
    en: 'number',
    acceptedAnswers: ['number'],
    pron: 'nám-ber',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'Can I take your phone number?',
    exampleEs: '¿Me puedes dar tu número de teléfono?'
  },
  {
    id: 'w-top-23',
    es: 'grupo',
    en: 'group',
    acceptedAnswers: ['group'],
    pron: 'grúp',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'A group of friends arrived at the pub.',
    exampleEs: 'Un grupo de amigos llegó al pub.'
  },
  {
    id: 'w-top-24',
    es: 'problema',
    en: 'problem',
    acceptedAnswers: ['problem', 'issue'],
    pron: 'pró-blem',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'No problem at all, mate.',
    exampleEs: 'Ningún problema, colega.'
  },
  {
    id: 'w-top-25',
    es: 'hecho / realidad',
    en: 'fact',
    acceptedAnswers: ['fact'],
    pron: 'fákt',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'In fact, it is much cheaper than that.',
    exampleEs: 'De hecho, es mucho más barato que eso.'
  },
  {
    id: 'w-top-26',
    es: 'bueno / buena',
    en: 'good',
    acceptedAnswers: ['good'],
    pron: 'gúd',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'That sounds like a very good idea.',
    exampleEs: 'Me parece muy buena idea.'
  },
  {
    id: 'w-top-27',
    es: 'nuevo / nueva',
    en: 'new',
    acceptedAnswers: ['new'],
    pron: 'niú',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'I bought a new jacket today.',
    exampleEs: 'Me he comprado una chaqueta nueva hoy.'
  },
  {
    id: 'w-top-28',
    es: 'primero / primera',
    en: 'first',
    acceptedAnswers: ['first'],
    pron: 'férst',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'This is my first time visiting Manchester.',
    exampleEs: 'Es mi primera vez visitando Mánchester.'
  },
  {
    id: 'w-top-29',
    es: 'último / pasada',
    en: 'last',
    acceptedAnswers: ['last'],
    pron: 'lást',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'I saw him last Friday at the pub.',
    exampleEs: 'Le vi el viernes pasado en el pub.'
  },
  {
    id: 'w-top-30',
    es: 'largo / mucho tiempo',
    en: 'long',
    acceptedAnswers: ['long'],
    pron: 'lóng',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'It has been a long day at work.',
    exampleEs: 'Ha sido un día largo en el curro.'
  },
  {
    id: 'w-top-31',
    es: 'grande',
    en: 'great',
    acceptedAnswers: ['great', 'big'],
    pron: 'gréit',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'That sounds great, let us do it!',
    exampleEs: '¡Suena genial, hagámoslo!'
  },
  {
    id: 'w-top-32',
    es: 'pequeño / poco',
    en: 'little',
    acceptedAnswers: ['little', 'small'],
    pron: 'lí-tol',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'Can you wait a little minute?',
    exampleEs: '¿Puedes esperar un minutito?'
  },
  {
    id: 'w-top-33',
    es: 'propio / propia',
    en: 'own',
    acceptedAnswers: ['own'],
    pron: 'óun',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'I have my own room in the flat.',
    exampleEs: 'Tengo mi propia habitación en el piso.'
  },
  {
    id: 'w-top-34',
    es: 'otro / otra',
    en: 'other',
    acceptedAnswers: ['other'],
    pron: 'á-der',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'Let us try the other supermarket.',
    exampleEs: 'Probemos el otro supermercado.'
  },
  {
    id: 'w-top-35',
    es: 'viejo / antiguo',
    en: 'old',
    acceptedAnswers: ['old'],
    pron: 'óuld',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'The old pub has a lot of history.',
    exampleEs: 'El viejo pub tiene mucha historia.'
  },
  {
    id: 'w-top-36',
    es: 'correcto / derecha',
    en: 'right',
    acceptedAnswers: ['right'],
    pron: 'ráit',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'You are completely right, mate.',
    exampleEs: 'Tienes toda la razón, colega.'
  },
  {
    id: 'w-top-37',
    es: 'alto / elevado',
    en: 'high',
    acceptedAnswers: ['high'],
    pron: 'jái',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'London rent is very high.',
    exampleEs: 'El alquiler en Londres es muy alto.'
  },
  {
    id: 'w-top-38',
    es: 'diferente',
    en: 'different',
    acceptedAnswers: ['different'],
    pron: 'dí-fe-rent',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'British English is slightly different.',
    exampleEs: 'El inglés británico es ligeramente diferente.'
  },
  {
    id: 'w-top-39',
    es: 'pequeño',
    en: 'small',
    acceptedAnswers: ['small', 'little'],
    pron: 'smól',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'I live in a small flat near the station.',
    exampleEs: 'Vivo en un piso pequeño cerca de la estación.'
  },
  {
    id: 'w-top-40',
    es: 'siguiente / próximo',
    en: 'next',
    acceptedAnswers: ['next'],
    pron: 'nékst',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'Get off at the next bus stop.',
    exampleEs: 'Bájate en la siguiente parada de autobús.'
  },
  {
    id: 'w-top-41',
    es: 'temprano',
    en: 'early',
    acceptedAnswers: ['early'],
    pron: 'ér-li',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'I need an early night today.',
    exampleEs: 'Necesito acostarme temprano hoy.'
  },
  {
    id: 'w-top-42',
    es: 'joven',
    en: 'young',
    acceptedAnswers: ['young'],
    pron: 'yáng',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'Lots of young people live in Camden.',
    exampleEs: 'Mucha gente joven vive en Camden.'
  },
  {
    id: 'w-top-43',
    es: 'importante',
    en: 'important',
    acceptedAnswers: ['important'],
    pron: 'im-pór-tant',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'It is important to keep your receipt.',
    exampleEs: 'Es importante guardar el ticket de compra.'
  },
  {
    id: 'w-top-44',
    es: 'pocos / pocas',
    en: 'few',
    acceptedAnswers: ['few'],
    pron: 'fiú',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'Only a few seats are left.',
    exampleEs: 'Solo quedan unos pocos asientos.'
  },
  {
    id: 'w-top-45',
    es: 'público',
    en: 'public',
    acceptedAnswers: ['public'],
    pron: 'pá-blik',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'Public transport is very frequent in London.',
    exampleEs: 'El transporte público es muy frecuente en Londres.'
  },
  {
    id: 'w-top-46',
    es: 'mismo / misma',
    en: 'same',
    acceptedAnswers: ['same'],
    pron: 'séim',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'Same to you, mate!',
    exampleEs: '¡Igualmente para ti, colega!'
  },
  {
    id: 'w-top-47',
    es: 'capaz',
    en: 'able',
    acceptedAnswers: ['able'],
    pron: 'éi-bol',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'I will be able to help you tomorrow.',
    exampleEs: 'Podré ayudarte mañana.'
  },
  {
    id: 'w-top-48',
    es: 'seguro / cierta',
    en: 'sure',
    acceptedAnswers: ['sure'],
    pron: 'shór',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'Are you sure about that?',
    exampleEs: '¿Estás seguro de eso?'
  },
  {
    id: 'w-top-49',
    es: 'posible',
    en: 'possible',
    acceptedAnswers: ['possible'],
    pron: 'pó-si-bol',
    category: 'top50',
    partOfSpeech: 'adjective',
    exampleEn: 'As soon as possible, please.',
    exampleEs: 'Lo antes posible, por favor.'
  },
  {
    id: 'w-top-50',
    es: 'dinero / pasta',
    en: 'money',
    acceptedAnswers: ['money', 'cash'],
    pron: 'má-ni',
    category: 'top50',
    partOfSpeech: 'noun',
    exampleEn: 'Do you have any cash on you?',
    exampleEs: '¿Llevas dinero suelto encima?'
  },

  // ==================== VERBOS CLAVE COTIDIANOS ====================
  {
    id: 'w-verb-1',
    es: 'conseguir / pillar / llegar (verbo multiusos)',
    en: 'get',
    acceptedAnswers: ['get', 'to get'],
    pron: 'guét',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Can I get a bottle of water, please?',
    exampleEs: '¿Me pones una botella de agua, por favor?'
  },
  {
    id: 'w-verb-2',
    es: 'hacer / fabricar',
    en: 'make',
    acceptedAnswers: ['make', 'to make'],
    pron: 'méik',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I need to make a phone call.',
    exampleEs: 'Tengo que hacer una llamada de teléfono.'
  },
  {
    id: 'w-verb-3',
    es: 'hacer (acciones/actividades)',
    en: 'do',
    acceptedAnswers: ['do', 'to do'],
    pron: 'dú',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'What are you doing tonight?',
    exampleEs: '¿Qué haces esta noche?'
  },
  {
    id: 'w-verb-4',
    es: 'saber / conocer',
    en: 'know',
    acceptedAnswers: ['know', 'to know'],
    pron: 'nóu',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Do you know where the nearest chemist is?',
    exampleEs: '¿Sabes dónde está la farmacia más cercana?'
  },
  {
    id: 'w-verb-5',
    es: 'pensar / creer',
    en: 'think',
    acceptedAnswers: ['think', 'to think'],
    pron: 'zínk',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I think it is going to rain.',
    exampleEs: 'Creo que va a llover.'
  },
  {
    id: 'w-verb-6',
    es: 'tomar / coger / tardar',
    en: 'take',
    acceptedAnswers: ['take', 'to take'],
    pron: 'téik',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'It takes 20 minutes on the tube.',
    exampleEs: 'Se tarda 20 minutos en el metro.'
  },
  {
    id: 'w-verb-7',
    es: 'ver',
    en: 'see',
    acceptedAnswers: ['see', 'to see'],
    pron: 'sí',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I see what you mean.',
    exampleEs: 'Ya veo lo que quieres decir.'
  },
  {
    id: 'w-verb-8',
    es: 'venir / llegar',
    en: 'come',
    acceptedAnswers: ['come', 'to come'],
    pron: 'kám',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Are you coming to the pub tonight?',
    exampleEs: '¿Vienes al pub esta noche?'
  },
  {
    id: 'w-verb-9',
    es: 'querer',
    en: 'want',
    acceptedAnswers: ['want', 'to want'],
    pron: 'uónt',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'What do you want to drink?',
    exampleEs: '¿Qué quieres beber?'
  },
  {
    id: 'w-verb-10',
    es: 'mirar / parecer',
    en: 'look',
    acceptedAnswers: ['look', 'to look'],
    pron: 'lúk',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Look at the queue at the bus stop!',
    exampleEs: '¡Mira la cola en la parada de autobús!'
  },
  {
    id: 'w-verb-11',
    es: 'dar',
    en: 'give',
    acceptedAnswers: ['give', 'to give'],
    pron: 'guív',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Can you give me five minutes?',
    exampleEs: '¿Me das cinco minutos?'
  },
  {
    id: 'w-verb-12',
    es: 'decir / contar',
    en: 'tell',
    acceptedAnswers: ['tell', 'to tell'],
    pron: 'tél',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Tell me when you are ready.',
    exampleEs: 'Dime cuándo estés listo.'
  },
  {
    id: 'w-verb-13',
    es: 'preguntar / pedir',
    en: 'ask',
    acceptedAnswers: ['ask', 'to ask'],
    pron: 'ásk',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Ask the driver which stop to get off.',
    exampleEs: 'Pregúntale al conductor en qué parada bajarte.'
  },
  {
    id: 'w-verb-14',
    es: 'parecer',
    en: 'seem',
    acceptedAnswers: ['seem', 'to seem'],
    pron: 'sím',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'He seems like a sound bloke.',
    exampleEs: 'Parece un buen tipo.'
  },
  {
    id: 'w-verb-15',
    es: 'sentir / encontrarse',
    en: 'feel',
    acceptedAnswers: ['feel', 'to feel'],
    pron: 'fíl',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I feel completely exhausted today.',
    exampleEs: 'Me siento completamente agotado hoy.'
  },
  {
    id: 'w-verb-16',
    es: 'intentar / probar',
    en: 'try',
    acceptedAnswers: ['try', 'to try'],
    pron: 'trái',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Let us try this new restaurant.',
    exampleEs: 'Probemos este nuevo restaurante.'
  },
  {
    id: 'w-verb-17',
    es: 'irse / dejar / salir',
    en: 'leave',
    acceptedAnswers: ['leave', 'to leave'],
    pron: 'lív',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'What time are you leaving the flat?',
    exampleEs: '¿A qué hora sales del piso?'
  },
  {
    id: 'w-verb-18',
    es: 'significar / pretender',
    en: 'mean',
    acceptedAnswers: ['mean', 'to mean'],
    pron: 'míin',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'What does this word mean in British English?',
    exampleEs: '¿Qué significa esta palabra en inglés británico?'
  },
  {
    id: 'w-verb-19',
    es: 'mantener / guardar',
    en: 'keep',
    acceptedAnswers: ['keep', 'to keep'],
    pron: 'kíip',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Keep the change, cheers mate!',
    exampleEs: '¡Quédate el cambio, gracias colega!'
  },
  {
    id: 'w-verb-20',
    es: 'dejar / permitir',
    en: 'let',
    acceptedAnswers: ['let', 'to let'],
    pron: 'lét',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Let me know when you arrive.',
    exampleEs: 'Avísame cuando llegues.'
  },
  {
    id: 'w-verb-21',
    es: 'ayudar',
    en: 'help',
    acceptedAnswers: ['help', 'to help'],
    pron: 'jélp',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Can I help you with those bags?',
    exampleEs: '¿Te ayudo con esas bolsas?'
  },
  {
    id: 'w-verb-22',
    es: 'hablar / charlar',
    en: 'talk',
    acceptedAnswers: ['talk', 'to talk', 'speak'],
    pron: 'tók',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'We need to talk about the rent.',
    exampleEs: 'Tenemos que hablar sobre el alquiler.'
  },
  {
    id: 'w-verb-23',
    es: 'empezar',
    en: 'start',
    acceptedAnswers: ['start', 'to start', 'begin'],
    pron: 'stárt',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'The film starts in ten minutes.',
    exampleEs: 'La película empieza en diez minutos.'
  },
  {
    id: 'w-verb-24',
    es: 'mostrar / enseñar',
    en: 'show',
    acceptedAnswers: ['show', 'to show'],
    pron: 'shóu',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Can you show me on Google Maps?',
    exampleEs: '¿Me lo puedes enseñar en Google Maps?'
  },
  {
    id: 'w-verb-25',
    es: 'oír / escuchar',
    en: 'hear',
    acceptedAnswers: ['hear', 'to hear'],
    pron: 'jíer',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I can hear the train coming.',
    exampleEs: 'Puedo oír venir el tren.'
  },
  {
    id: 'w-verb-26',
    es: 'entender / comprender',
    en: 'understand',
    acceptedAnswers: ['understand', 'to understand'],
    pron: 'an-der-stánd',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I understand what you are saying.',
    exampleEs: 'Entiendo lo que estás diciendo.'
  },
  {
    id: 'w-verb-27',
    es: 'creer',
    en: 'believe',
    acceptedAnswers: ['believe', 'to believe'],
    pron: 'bi-líiv',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I cannot believe how expensive this is!',
    exampleEs: '¡No me puedo creer lo caro que es esto!'
  },
  {
    id: 'w-verb-28',
    es: 'traer',
    en: 'bring',
    acceptedAnswers: ['bring', 'to bring'],
    pron: 'bríng',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Can you bring some milk home?',
    exampleEs: '¿Puedes traer algo de leche a casa?'
  },
  {
    id: 'w-verb-29',
    es: 'ocurrir / pasar',
    en: 'happen',
    acceptedAnswers: ['happen', 'to happen'],
    pron: 'já-pen',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'What happened to the train?',
    exampleEs: '¿Qué le ha pasado al tren?'
  },
  {
    id: 'w-verb-30',
    es: 'pagar',
    en: 'pay',
    acceptedAnswers: ['pay', 'to pay'],
    pron: 'péi',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Can I pay contactless, please?',
    exampleEs: '¿Puedo pagar contactless, por favor?'
  },
  {
    id: 'w-verb-31',
    es: 'conocer / quedar con alguien',
    en: 'meet',
    acceptedAnswers: ['meet', 'to meet'],
    pron: 'míit',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Let us meet outside the station at seven.',
    exampleEs: 'Quedemos fuera de la estación a las siete.'
  },
  {
    id: 'w-verb-32',
    es: 'aprender',
    en: 'learn',
    acceptedAnswers: ['learn', 'to learn'],
    pron: 'lérn',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I am learning everyday British English.',
    exampleEs: 'Estoy aprendiendo inglés cotidiano británico.'
  },
  {
    id: 'w-verb-33',
    es: 'cambiar',
    en: 'change',
    acceptedAnswers: ['change', 'to change'],
    pron: 'chéiny',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'You need to change trains at King\'s Cross.',
    exampleEs: 'Tienes que cambiar de tren en King\'s Cross.'
  },
  {
    id: 'w-verb-34',
    es: 'esperar',
    en: 'wait',
    acceptedAnswers: ['wait', 'to wait'],
    pron: 'uéit',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Wait for me at the entrance.',
    exampleEs: 'Espérame en la entrada.'
  },
  {
    id: 'w-verb-35',
    es: 'recordar / acordarse',
    en: 'remember',
    acceptedAnswers: ['remember', 'to remember'],
    pron: 'ri-mém-ber',
    category: 'verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Remember to tap out with your Oyster card.',
    exampleEs: 'Acuérdate de pasar la tarjeta Oyster al salir.'
  },

  // ==================== CONCEPTOS IMPRESCINDIBLES (KNOWLEDGE, ETC.) ====================
  {
    id: 'w-core-1',
    es: 'conocimiento / saber',
    en: 'knowledge',
    acceptedAnswers: ['knowledge'],
    pron: 'nó-ledzh',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'He has great knowledge of London streets.',
    exampleEs: 'Tiene un gran conocimiento de las calles de Londres.'
  },
  {
    id: 'w-core-2',
    es: 'experiencia',
    en: 'experience',
    acceptedAnswers: ['experience'],
    pron: 'ik-spí-riens',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Living in the UK is an amazing experience.',
    exampleEs: 'Vivir en Reino Unido es una experiencia increíble.'
  },
  {
    id: 'w-core-3',
    es: 'habilidad / destreza',
    en: 'skill',
    acceptedAnswers: ['skill'],
    pron: 'skíl',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Speaking English on the phone is a useful skill.',
    exampleEs: 'Hablar inglés por teléfono es una habilidad muy útil.'
  },
  {
    id: 'w-core-4',
    es: 'capacidad / aptitud',
    en: 'ability',
    acceptedAnswers: ['ability'],
    pron: 'a-bí-li-ti',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'He has the ability to learn very fast.',
    exampleEs: 'Tiene la capacidad de aprender muy rápido.'
  },
  {
    id: 'w-core-5',
    es: 'propósito / finalidad',
    en: 'purpose',
    acceptedAnswers: ['purpose'],
    pron: 'pér-pos',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'What is the purpose of this meeting?',
    exampleEs: '¿Cuál es el propósito de esta reunión?'
  },
  {
    id: 'w-core-6',
    es: 'comportamiento / conducta',
    en: 'behavior',
    acceptedAnswers: ['behavior', 'behaviour'],
    pron: 'bi-jéi-vior',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Good behavior is appreciated on the tube.',
    exampleEs: 'Se agradece el buen comportamiento en el metro.'
  },
  {
    id: 'w-core-7',
    es: 'relación / trato',
    en: 'relationship',
    acceptedAnswers: ['relationship'],
    pron: 'ri-léi-shon-ship',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'I have a great relationship with my landlord.',
    exampleEs: 'Tengo una excelente relación con mi casero.'
  },
  {
    id: 'w-core-8',
    es: 'entorno / medio ambiente',
    en: 'environment',
    acceptedAnswers: ['environment'],
    pron: 'en-vái-ron-ment',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'It is a friendly work environment.',
    exampleEs: 'Es un entorno de trabajo muy amigable.'
  },
  {
    id: 'w-core-9',
    es: 'éxito',
    en: 'success',
    acceptedAnswers: ['success'],
    pron: 'sak-sés',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'The job interview was a complete success.',
    exampleEs: 'La entrevista de trabajo fue un éxito rotundo.'
  },
  {
    id: 'w-core-10',
    es: 'asunto / problema / tema',
    en: 'issue',
    acceptedAnswers: ['issue', 'problem'],
    pron: 'í-shu',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'There is a minor issue with the hot water.',
    exampleEs: 'Hay un pequeño problema con el agua caliente.'
  },
  {
    id: 'w-core-11',
    es: 'elección / opción',
    en: 'choice',
    acceptedAnswers: ['choice'],
    pron: 'chóis',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'You made the right choice, mate.',
    exampleEs: 'Tomaste la elección correcta, colega.'
  },
  {
    id: 'w-core-12',
    es: 'decisión',
    en: 'decision',
    acceptedAnswers: ['decision'],
    pron: 'di-sí-shon',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'It was a tough decision to move abroad.',
    exampleEs: 'Fue una decisión difícil mudarse al extranjero.'
  },
  {
    id: 'w-core-13',
    es: 'consejo (incontable en inglés)',
    en: 'advice',
    acceptedAnswers: ['advice'],
    pron: 'ad-váis',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Can you give me a piece of advice?',
    exampleEs: '¿Me puedes dar un consejo?'
  },
  {
    id: 'w-core-14',
    es: 'oportunidad / probabilidad',
    en: 'chance',
    acceptedAnswers: ['chance', 'opportunity'],
    pron: 'cháns',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Is there any chance of getting a discount?',
    exampleEs: '¿Hay alguna posibilidad de conseguir descuento?'
  },
  {
    id: 'w-core-15',
    es: 'esfuerzo',
    en: 'effort',
    acceptedAnswers: ['effort'],
    pron: 'é-fort',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Learning the language requires daily effort.',
    exampleEs: 'Aprender el idioma requiere esfuerzo diario.'
  },
  {
    id: 'w-core-16',
    es: 'objetivo / meta',
    en: 'goal',
    acceptedAnswers: ['goal', 'target'],
    pron: 'góul',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'My goal is to chat fluently with locals.',
    exampleEs: 'Mi objetivo es charlar con soltura con los locales.'
  },
  {
    id: 'w-core-17',
    es: 'error / equivocación',
    en: 'mistake',
    acceptedAnswers: ['mistake', 'error'],
    pron: 'mis-téik',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Do not worry, everyone makes mistakes.',
    exampleEs: 'No te preocupes, todo el mundo comete errores.'
  },
  {
    id: 'w-core-18',
    es: 'verdad',
    en: 'truth',
    acceptedAnswers: ['truth'],
    pron: 'trúuz',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'To tell you the truth, I was quite nervous.',
    exampleEs: 'A decir verdad, estaba bastante nervioso.'
  },
  {
    id: 'w-core-19',
    es: 'duda',
    en: 'doubt',
    acceptedAnswers: ['doubt'],
    pron: 'dáut',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Without a doubt, London is a vibrant city.',
    exampleEs: 'Sin duda, Londres es una ciudad vibrante.'
  },
  {
    id: 'w-core-20',
    es: 'confianza (en alguien)',
    en: 'trust',
    acceptedAnswers: ['trust'],
    pron: 'trást',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Trust is essential between flatmates.',
    exampleEs: 'La confianza es esencial entre compañeros de piso.'
  },
  {
    id: 'w-core-21',
    es: 'seguridad en uno mismo',
    en: 'confidence',
    acceptedAnswers: ['confidence'],
    pron: 'kón-fi-dens',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Practice gives you confidence to speak.',
    exampleEs: 'La práctica te da seguridad para hablar.'
  },
  {
    id: 'w-core-22',
    es: 'reto / desafío',
    en: 'challenge',
    acceptedAnswers: ['challenge'],
    pron: 'chá-leny',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Understanding fast British accents is a challenge.',
    exampleEs: 'Entender los acentos británicos rápidos es un reto.'
  },
  {
    id: 'w-core-23',
    es: 'hábito / costumbre',
    en: 'habit',
    acceptedAnswers: ['habit'],
    pron: 'já-bit',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Drinking tea in the afternoon is a British habit.',
    exampleEs: 'Tomar té por la tarde es una costumbre británica.'
  },
  {
    id: 'w-core-24',
    es: 'mentalidad',
    en: 'mindset',
    acceptedAnswers: ['mindset'],
    pron: 'máind-set',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'A positive mindset makes all the difference.',
    exampleEs: 'Una mentalidad positiva marca toda la diferencia.'
  },
  {
    id: 'w-core-25',
    es: 'salud',
    en: 'health',
    acceptedAnswers: ['health'],
    pron: 'jélz',
    category: 'core_concepts',
    partOfSpeech: 'noun',
    exampleEn: 'Register with the NHS for your health.',
    exampleEs: 'Regístrate en el NHS por tu salud.'
  },

  // ==================== CONECTORES Y PALABRAS DE ENLACE ====================
  {
    id: 'w-conn-1',
    es: 'aunque / a pesar de que',
    en: 'although',
    acceptedAnswers: ['although', 'even though', 'though'],
    pron: 'ol-dóu',
    category: 'connectors',
    partOfSpeech: 'connector',
    exampleEn: 'Although it was raining, we went for a walk.',
    exampleEs: 'Aunque llovía, fuimos a dar un paseo.'
  },
  {
    id: 'w-conn-2',
    es: 'sin embargo / no obstante',
    en: 'however',
    acceptedAnswers: ['however'],
    pron: 'jau-é-ver',
    category: 'connectors',
    partOfSpeech: 'connector',
    exampleEn: 'The flat is small. However, the location is perfect.',
    exampleEs: 'El piso es pequeño. Sin embargo, la ubicación es perfecta.'
  },
  {
    id: 'w-conn-3',
    es: 'en vez de / en lugar de',
    en: 'instead of',
    acceptedAnswers: ['instead of'],
    pron: 'in-stéd of',
    category: 'connectors',
    partOfSpeech: 'connector',
    exampleEn: 'Let us take the bus instead of the tube.',
    exampleEs: 'Cojamos el autobús en vez del metro.'
  },
  {
    id: 'w-conn-4',
    es: 'debido a / por culpa de',
    en: 'because of',
    acceptedAnswers: ['because of', 'due to'],
    pron: 'bi-kós of',
    category: 'connectors',
    partOfSpeech: 'connector',
    exampleEn: 'The train is delayed because of bad weather.',
    exampleEs: 'El tren va con retraso debido al mal tiempo.'
  },
  {
    id: 'w-conn-5',
    es: 'así como / además de',
    en: 'as well as',
    acceptedAnswers: ['as well as'],
    pron: 'as uél as',
    category: 'connectors',
    partOfSpeech: 'connector',
    exampleEn: 'I bought milk as well as some bread.',
    exampleEs: 'Compré leche además de algo de pan.'
  },

  // ==================== VIDA COTIDIANA EN UK ====================
  {
    id: 'w-uk-1',
    es: 'casero / propietario',
    en: 'landlord',
    acceptedAnswers: ['landlord', 'landlady'],
    pron: 'lánd-lord',
    category: 'uk_life',
    partOfSpeech: 'noun',
    exampleEn: 'I need to call the landlord about the heating.',
    exampleEs: 'Tengo que llamar al casero por la calefacción.'
  },
  {
    id: 'w-uk-2',
    es: 'factura / cuenta',
    en: 'bill',
    acceptedAnswers: ['bill'],
    pron: 'bíl',
    category: 'uk_life',
    partOfSpeech: 'noun',
    exampleEn: 'Are bills included in the monthly rent?',
    exampleEs: '¿Están las facturas incluidas en el alquiler mensual?'
  },
  {
    id: 'w-uk-3',
    es: 'fianza / depósito',
    en: 'deposit',
    acceptedAnswers: ['deposit'],
    pron: 'di-pó-sit',
    category: 'uk_life',
    partOfSpeech: 'noun',
    exampleEn: 'You will get your deposit back when you move out.',
    exampleEs: 'Te devolverán la fianza cuando te mudes.'
  },
  {
    id: 'w-uk-4',
    es: 'cola / hacer cola',
    en: 'queue',
    acceptedAnswers: ['queue'],
    pron: 'kiú',
    category: 'uk_life',
    partOfSpeech: 'noun',
    exampleEn: 'British people respect the queue.',
    exampleEs: 'Los británicos respetan la cola.'
  },
  {
    id: 'w-uk-5',
    es: 'grifo',
    en: 'tap',
    acceptedAnswers: ['tap'],
    pron: 'táp',
    category: 'uk_life',
    partOfSpeech: 'noun',
    exampleEn: 'Can I have a glass of tap water, please?',
    exampleEs: '¿Me puedes poner un vaso de agua del grifo, por favor?'
  },

  // ==================== VERBOS EN PASADO (PAST SIMPLE) ====================
  {
    id: 'w-past-1',
    es: 'fue / fui / fuimos (pasado de go)',
    en: 'went',
    acceptedAnswers: ['went'],
    pron: 'uént',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'We went to the pub after work yesterday.',
    exampleEs: 'Fuimos al pub después del trabajo ayer.'
  },
  {
    id: 'w-past-2',
    es: 'vio / vi / vimos (pasado de see)',
    en: 'saw',
    acceptedAnswers: ['saw'],
    pron: 'só',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I saw Sarah on the tube this morning.',
    exampleEs: 'Vi a Sarah en el metro esta mañana.'
  },
  {
    id: 'w-past-3',
    es: 'tomó / cogió / tardó (pasado de take)',
    en: 'took',
    acceptedAnswers: ['took'],
    pron: 'túk',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'The journey took almost an hour.',
    exampleEs: 'El viaje tardó casi una hora.'
  },
  {
    id: 'w-past-4',
    es: 'vino / vine / vinimos (pasado de come)',
    en: 'came',
    acceptedAnswers: ['came'],
    pron: 'kéim',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'My flatmate came home very late.',
    exampleEs: 'Mi compañero de piso vino a casa muy tarde.'
  },
  {
    id: 'w-past-5',
    es: 'consiguió / llegó / pilló (pasado de get)',
    en: 'got',
    acceptedAnswers: ['got'],
    pron: 'gót',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I got the job at the cafe!',
    exampleEs: '¡Conseguí el trabajo en la cafetería!'
  },
  {
    id: 'w-past-6',
    es: 'hizo / fabriqué (pasado de make)',
    en: 'made',
    acceptedAnswers: ['made'],
    pron: 'méid',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'He made a mistake on the form.',
    exampleEs: 'Cometió un error en el formulario.'
  },
  {
    id: 'w-past-7',
    es: 'hizo / hice (pasado de do)',
    en: 'did',
    acceptedAnswers: ['did'],
    pron: 'díd',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'What did you do over the weekend?',
    exampleEs: '¿Qué hiciste durante el fin de semana?'
  },
  {
    id: 'w-past-8',
    es: 'sabía / conocí (pasado de know)',
    en: 'knew',
    acceptedAnswers: ['knew'],
    pron: 'niú',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I knew the answer immediately.',
    exampleEs: 'Sabía la respuesta inmediatamente.'
  },
  {
    id: 'w-past-9',
    es: 'pensó / creí (pasado de think)',
    en: 'thought',
    acceptedAnswers: ['thought'],
    pron: 'zót',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I thought the train was cancelled.',
    exampleEs: 'Pensé que el tren estaba cancelado.'
  },
  {
    id: 'w-past-10',
    es: 'dijo / contó (pasado de tell)',
    en: 'told',
    acceptedAnswers: ['told'],
    pron: 'tóuld',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'The landlord told us the rent is going up.',
    exampleEs: 'El casero nos dijo que el alquiler sube.'
  },
  {
    id: 'w-past-11',
    es: 'dio / dimos (pasado de give)',
    en: 'gave',
    acceptedAnswers: ['gave'],
    pron: 'guéiv',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'She gave me directions to the station.',
    exampleEs: 'Me dio indicaciones para llegar a la estación.'
  },
  {
    id: 'w-past-12',
    es: 'encontró / encontré (pasado de find)',
    en: 'found',
    acceptedAnswers: ['found'],
    pron: 'fáund',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I found a great flat in Camden.',
    exampleEs: 'Encontré un piso genial en Camden.'
  },
  {
    id: 'w-past-13',
    es: 'salió / dejó / marchó (pasado de leave)',
    en: 'left',
    acceptedAnswers: ['left'],
    pron: 'léft',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'He left his umbrella on the bus.',
    exampleEs: 'Se dejó el paraguas en el autobús.'
  },
  {
    id: 'w-past-14',
    es: 'sintió / sentí (pasado de feel)',
    en: 'felt',
    acceptedAnswers: ['felt'],
    pron: 'félt',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I felt knackered after moving boxes all day.',
    exampleEs: 'Me sentí reventado tras mover cajas todo el día.'
  },
  {
    id: 'w-past-15',
    es: 'trajo / trajimos (pasado de bring)',
    en: 'brought',
    acceptedAnswers: ['brought'],
    pron: 'brót',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'He brought some drinks to the flat.',
    exampleEs: 'Trajo algunas bebidas al piso.'
  },
  {
    id: 'w-past-16',
    es: 'compró / compré (pasado de buy)',
    en: 'bought',
    acceptedAnswers: ['bought'],
    pron: 'bót',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I bought a coffee from Pret this morning.',
    exampleEs: 'Compré un café de Pret esta mañana.'
  },
  {
    id: 'w-past-17',
    es: 'habló / hablamos (pasado de speak)',
    en: 'spoke',
    acceptedAnswers: ['spoke'],
    pron: 'spóuk',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I spoke to the manager about the refund.',
    exampleEs: 'Hablé con el encargado sobre la devolución.'
  },
  {
    id: 'w-past-18',
    es: 'escribió / escribí (pasado de write)',
    en: 'wrote',
    acceptedAnswers: ['wrote'],
    pron: 'róut',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'She wrote a message on WhatsApp.',
    exampleEs: 'Ella escribió un mensaje por WhatsApp.'
  },
  {
    id: 'w-past-19',
    es: 'conoció / quedó (pasado de meet)',
    en: 'met',
    acceptedAnswers: ['met'],
    pron: 'mét',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'We met outside the tube station.',
    exampleEs: 'Quedamos fuera de la estación de metro.'
  },
  {
    id: 'w-past-20',
    es: 'pagó / pagué (pasado de pay)',
    en: 'paid',
    acceptedAnswers: ['paid'],
    pron: 'péid',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I paid ten quid for the ticket.',
    exampleEs: 'Pagué diez libras por la entrada.'
  },
  {
    id: 'w-past-21',
    es: 'oyó / escuché (pasado de hear)',
    en: 'heard',
    acceptedAnswers: ['heard'],
    pron: 'jérd',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I heard the announcement on the platform.',
    exampleEs: 'Oí el aviso en el andén.'
  },
  {
    id: 'w-past-22',
    es: 'entendió / comprendí (pasado de understand)',
    en: 'understood',
    acceptedAnswers: ['understood'],
    pron: 'an-der-stúd',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I understood his accent without any trouble.',
    exampleEs: 'Entendí su acento sin ningún problema.'
  },
  {
    id: 'w-past-23',
    es: 'se convirtió / pasó a ser (pasado de become)',
    en: 'became',
    acceptedAnswers: ['became'],
    pron: 'bi-kéim',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'He became a regular customer at the pub.',
    exampleEs: 'Se convirtió en un cliente habitual del pub.'
  },
  {
    id: 'w-past-24',
    es: 'perdió / perdí (pasado de lose)',
    en: 'lost',
    acceptedAnswers: ['lost'],
    pron: 'lóst',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I lost my keys on the way home.',
    exampleEs: 'Perdí mis llaves de camino a casa.'
  },
  {
    id: 'w-past-25',
    es: 'ganó / ganamos (pasado de win)',
    en: 'won',
    acceptedAnswers: ['won'],
    pron: 'uón',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'Our local football team won yesterday.',
    exampleEs: 'Nuestro equipo local de fútbol ganó ayer.'
  },
  {
    id: 'w-past-26',
    es: 'leyó / leí (pasado de read)',
    en: 'read',
    acceptedAnswers: ['read'],
    pron: 'réd',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I read the tenancy contract carefully.',
    exampleEs: 'Leí el contrato de alquiler con atención.'
  },
  {
    id: 'w-past-27',
    es: 'gastó / pasó tiempo (pasado de spend)',
    en: 'spent',
    acceptedAnswers: ['spent'],
    pron: 'spént',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'We spent the whole afternoon in Hyde Park.',
    exampleEs: 'Pasamos toda la tarde en Hyde Park.'
  },
  {
    id: 'w-past-28',
    es: 'construyó / fabricó (pasado de build)',
    en: 'built',
    acceptedAnswers: ['built'],
    pron: 'bílt',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'They built new flats down the road.',
    exampleEs: 'Construyeron pisos nuevos al final de la calle.'
  },
  {
    id: 'w-past-29',
    es: 'envió / mandó (pasado de send)',
    en: 'sent',
    acceptedAnswers: ['sent'],
    pron: 'sént',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I sent you a WhatsApp earlier.',
    exampleEs: 'Te envié un WhatsApp antes.'
  },
  {
    id: 'w-past-30',
    es: 'cayó / caí (pasado de fall)',
    en: 'fell',
    acceptedAnswers: ['fell'],
    pron: 'fél',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'He fell off his bike on the wet street.',
    exampleEs: 'Se cayó de la bici en la calle mojada.'
  },
  {
    id: 'w-past-31',
    es: 'rompió / rompí (pasado de break)',
    en: 'broke',
    acceptedAnswers: ['broke'],
    pron: 'bróuk',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'The boiler broke down in the middle of winter.',
    exampleEs: 'La caldera se rompió en pleno invierno.'
  },
  {
    id: 'w-past-32',
    es: 'eligió / elegí (pasado de choose)',
    en: 'chose',
    acceptedAnswers: ['chose'],
    pron: 'chóus',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I chose the second-hand car part to save money.',
    exampleEs: 'Elegí la pieza de segunda mano para ahorrar dinero.'
  },
  {
    id: 'w-past-33',
    es: 'olvidó / olvidé (pasado de forget)',
    en: 'forgot',
    acceptedAnswers: ['forgot'],
    pron: 'for-gót',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I forgot to tap out at the station.',
    exampleEs: 'Olvidé pasar la tarjeta al salir de la estación.'
  },
  {
    id: 'w-past-34',
    es: 'condujo / conduje (pasado de drive)',
    en: 'drove',
    acceptedAnswers: ['drove'],
    pron: 'dróuv',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'He drove all the way to Manchester.',
    exampleEs: 'Condujo todo el camino hasta Mánchester.'
  },
  {
    id: 'w-past-35',
    es: 'durmió / dormí (pasado de sleep)',
    en: 'slept',
    acceptedAnswers: ['slept'],
    pron: 'slépt',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'I slept like a log after the long flight.',
    exampleEs: 'Dormí como un tronco tras el vuelo largo.'
  },
  {
    id: 'w-past-36',
    es: 'llevó puesto / vistió (pasado de wear)',
    en: 'wore',
    acceptedAnswers: ['wore'],
    pron: 'uór',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'She wore a warm coat because it was freezing.',
    exampleEs: 'Llevó un abrigo abrigado porque estaba helando.'
  },
  {
    id: 'w-past-37',
    es: 'bebió / bebí (pasado de drink)',
    en: 'drank',
    acceptedAnswers: ['drank'],
    pron: 'dránk',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'We drank a couple of pints of cider.',
    exampleEs: 'Bebimos un par de pintas de sidra.'
  },
  {
    id: 'w-past-38',
    es: 'comió / comí (pasado de eat)',
    en: 'ate',
    acceptedAnswers: ['ate'],
    pron: 'éit',
    category: 'past_verbs',
    partOfSpeech: 'verb',
    exampleEn: 'We ate fish and chips near the market.',
    exampleEs: 'Comimos fish and chips cerca del mercado.'
  }
];

const B1_EXISTING_IDS = new Set([
  'w-top-18', 'w-top-19', 'w-top-20', 'w-top-21', 'w-top-25', 'w-top-33', 'w-top-44', 'w-top-45', 'w-top-47',
  'w-verb-14', 'w-verb-18', 'w-verb-19', 'w-verb-20', 'w-verb-27', 'w-verb-29',
  'w-core-1', 'w-core-2', 'w-core-3', 'w-core-4', 'w-core-6', 'w-core-7', 'w-core-8', 'w-core-9', 'w-core-10',
  'w-core-11', 'w-core-12', 'w-core-13', 'w-core-14', 'w-core-15', 'w-core-16', 'w-core-17', 'w-core-18',
  'w-core-20', 'w-core-22', 'w-core-23',
  'w-conn-1', 'w-conn-3', 'w-conn-4', 'w-conn-5',
  'w-uk-1', 'w-uk-3', 'w-uk-4', 'w-uk-5',
  'w-past-9', 'w-past-15', 'w-past-22', 'w-past-23', 'w-past-32', 'w-past-36'
]);

const B2_EXISTING_IDS = new Set([
  'w-conn-2', // however
  'w-core-5', // purpose
  'w-core-19', // doubt
  'w-core-21', // confidence
  'w-core-24' // mindset
]);

// 50 términos B2 de alto valor para ampliar el bloque avanzado
const B2_EXPANSION_WORDS: DictionaryWord[] = [
  // ---- Conectores B2 (12) ----
  { id: 'w-b2-1', es: 'por lo tanto', en: 'therefore', acceptedAnswers: ['therefore'], pron: 'dér-for', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'It rained all morning; therefore, we stayed inside.', exampleEs: 'Llovió toda la mañana; por lo tanto, nos quedamos dentro.' },
  { id: 'w-b2-2', es: 'además (formal)', en: 'moreover', acceptedAnswers: ['moreover'], pron: 'mo-róu-ver', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'The flat is cheap; moreover, it is close to the tube.', exampleEs: 'El piso es barato; además, está cerca del metro.' },
  { id: 'w-b2-3', es: 'es más / además', en: 'furthermore', acceptedAnswers: ['furthermore'], pron: 'fér-der-mor', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'He arrived late; furthermore, he forgot the files.', exampleEs: 'Llegó tarde; es más, se olvidó los archivos.' },
  { id: 'w-b2-4', es: 'mientras que (contraste)', en: 'whereas', acceptedAnswers: ['whereas'], pron: 'uer-ás', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'I prefer tea, whereas my sister loves coffee.', exampleEs: 'Yo prefiero el té, mientras que a mi hermana le encanta el café.' },
  { id: 'w-b2-5', es: 'no obstante / sin embargo', en: 'nevertheless', acceptedAnswers: ['nevertheless'], pron: 'ne-ver-de-lés', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'The exam was tough; nevertheless, she passed easily.', exampleEs: 'El examen fue duro; no obstante, aprobó fácilmente.' },
  { id: 'w-b2-6', es: 'a pesar de (+ sust./-ing)', en: 'despite', acceptedAnswers: ['despite'], pron: 'dis-páit', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'Despite the delay, everyone stayed calm.', exampleEs: 'A pesar del retraso, todo el mundo mantuvo la calma.' },
  { id: 'w-b2-7', es: 'a menos que', en: 'unless', acceptedAnswers: ['unless'], pron: 'an-lés', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'We will miss the train unless we leave now.', exampleEs: 'Perderemos el tren a menos que salgamos ya.' },
  { id: 'w-b2-8', es: 'mientras tanto', en: 'meanwhile', acceptedAnswers: ['meanwhile'], pron: 'mín-uail', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'You set the table; meanwhile, I will make the sauce.', exampleEs: 'Pon la mesa; mientras tanto, haré la salsa.' },
  { id: 'w-b2-9', es: 'de lo contrario / si no', en: 'otherwise', acceptedAnswers: ['otherwise'], pron: 'á-der-uais', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'Take a coat; otherwise, you will freeze tonight.', exampleEs: 'Lleva abrigo; si no, te quedarás helado esta noche.' },
  { id: 'w-b2-10', es: 'de ahí / por consiguiente', en: 'hence', acceptedAnswers: ['hence'], pron: 'jéns', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'Traffic doubled, hence the longer commute.', exampleEs: 'El tráfico se duplicó, de ahí el trayecto más largo.' },
  { id: 'w-b2-11', es: 'a pesar de (con of)', en: 'in spite of', acceptedAnswers: ['in spite of'], pron: 'in spáit ov', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'In spite of the cold, we walked along the river.', exampleEs: 'A pesar del frío, paseamos junto al río.' },
  { id: 'w-b2-12', es: 'siempre y cuando', en: 'provided that', acceptedAnswers: ['provided that', 'providing that'], pron: 'pro-vái-ded dat', category: 'connectors', partOfSpeech: 'connector', level: 'B2', exampleEn: 'You can borrow the car provided that you refuel it.', exampleEs: 'Puedes coger el coche siempre y cuando le eches gasolina.' },

  // ---- Verbos B2 (14) ----
  { id: 'w-b2-13', es: 'lograr / alcanzar', en: 'achieve', acceptedAnswers: ['achieve'], pron: 'a-chív', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'You can achieve B2 with steady daily practice.', exampleEs: 'Puedes lograr el B2 con práctica diaria constante.' },
  { id: 'w-b2-14', es: 'permitirse (dinero/tiempo)', en: 'afford', acceptedAnswers: ['afford'], pron: 'a-fórd', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'I cannot afford to rent a flat on my own yet.', exampleEs: 'Todavía no puedo permitirme alquilar un piso solo.' },
  { id: 'w-b2-15', es: 'evitar', en: 'avoid', acceptedAnswers: ['avoid'], pron: 'a-vóid', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'I try to avoid driving in central London.', exampleEs: 'Intento evitar conducir por el centro de Londres.' },
  { id: 'w-b2-16', es: 'lograr / apañárselas', en: 'manage', acceptedAnswers: ['manage'], pron: 'má-nich', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'We managed to catch the last train home.', exampleEs: 'Conseguimos coger el último tren a casa.' },
  { id: 'w-b2-17', es: 'convencer / persuadir', en: 'persuade', acceptedAnswers: ['persuade'], pron: 'per-suéid', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'She persuaded me to apply for the role.', exampleEs: 'Me convenció para solicitar el puesto.' },
  { id: 'w-b2-18', es: 'requerir / exigir', en: 'require', acceptedAnswers: ['require'], pron: 'ri-kuái-er', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'This job requires strong writing skills.', exampleEs: 'Este trabajo requiere buena habilidad escrita.' },
  { id: 'w-b2-19', es: 'costar trabajo / luchar', en: 'struggle', acceptedAnswers: ['struggle'], pron: 'strá-gol', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'Many learners struggle with silent letters.', exampleEs: 'A muchos estudiantes les cuestan las letras mudas.' },
  { id: 'w-b2-20', es: 'impedir / prevenir', en: 'prevent', acceptedAnswers: ['prevent'], pron: 'pri-vént', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'Good habits prevent last-minute stress.', exampleEs: 'Los buenos hábitos evitan el estrés de última hora.' },
  { id: 'w-b2-21', es: 'superar (un obstáculo)', en: 'overcome', acceptedAnswers: ['overcome'], pron: 'ou-ver-kám', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'He overcame his fear of speaking in public.', exampleEs: 'Superó su miedo a hablar en público.' },
  { id: 'w-b2-22', es: 'suponer / dar por hecho', en: 'assume', acceptedAnswers: ['assume'], pron: 'a-siúm', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'Do not assume everyone knows the rules.', exampleEs: 'No des por hecho que todos saben las normas.' },
  { id: 'w-b2-23', es: 'afirmar / reclamar', en: 'claim', acceptedAnswers: ['claim'], pron: 'kléim', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'They claimed the parcel had been delivered.', exampleEs: 'Afirmaron que el paquete había sido entregado.' },
  { id: 'w-b2-24', es: 'negar', en: 'deny', acceptedAnswers: ['deny'], pron: 'di-nái', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'He denied breaking the office printer.', exampleEs: 'Negó haber roto la impresora de la oficina.' },
  { id: 'w-b2-25', es: 'posponer / aplazar', en: 'postpone', acceptedAnswers: ['postpone'], pron: 'post-póun', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'We had to postpone the meeting until Monday.', exampleEs: 'Tuvimos que posponer la reunión hasta el lunes.' },
  { id: 'w-b2-26', es: 'animar / fomentar', en: 'encourage', acceptedAnswers: ['encourage'], pron: 'in-ká-rich', category: 'verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'My manager encourages honest feedback.', exampleEs: 'Mi jefe fomenta los comentarios sinceros.' },

  // ---- Conceptos y adjetivos B2 (14) ----
  { id: 'w-b2-27', es: 'resultado / desenlace', en: 'outcome', acceptedAnswers: ['outcome'], pron: 'áut-kam', category: 'core_concepts', partOfSpeech: 'noun', level: 'B2', exampleEn: 'We are still waiting for the outcome of the interview.', exampleEs: 'Seguimos esperando el resultado de la entrevista.' },
  { id: 'w-b2-28', es: 'inconveniente / pega', en: 'drawback', acceptedAnswers: ['drawback'], pron: 'dró-bak', category: 'core_concepts', partOfSpeech: 'noun', level: 'B2', exampleEn: 'The only drawback is the long morning commute.', exampleEs: 'El único inconveniente es el largo trayecto de la mañana.' },
  { id: 'w-b2-29', es: 'enfoque / manera de abordar', en: 'approach', acceptedAnswers: ['approach'], pron: 'a-próuch', category: 'core_concepts', partOfSpeech: 'noun', level: 'B2', exampleEn: 'We need a simpler approach to learning verbs.', exampleEs: 'Necesitamos un enfoque más sencillo para aprender verbos.' },
  { id: 'w-b2-30', es: 'escasez / falta', en: 'shortage', acceptedAnswers: ['shortage'], pron: 'shór-tich', category: 'core_concepts', partOfSpeech: 'noun', level: 'B2', exampleEn: 'There is a shortage of affordable housing here.', exampleEs: 'Hay escasez de vivienda asequible aquí.' },
  { id: 'w-b2-31', es: 'fecha límite / plazo', en: 'deadline', acceptedAnswers: ['deadline'], pron: 'déd-lain', category: 'core_concepts', partOfSpeech: 'noun', level: 'B2', exampleEn: 'The deadline for the report is Friday at five.', exampleEs: 'La fecha límite del informe es el viernes a las cinco.' },
  { id: 'w-b2-32', es: 'fiable / de confianza', en: 'reliable', acceptedAnswers: ['reliable'], pron: 'ri-lái-a-bol', category: 'core_concepts', partOfSpeech: 'adjective', level: 'B2', exampleEn: 'That old hatchback is remarkably reliable.', exampleEs: 'Ese coche viejo es sorprendentemente fiable.' },
  { id: 'w-b2-33', es: 'testarudo / cabezota', en: 'stubborn', acceptedAnswers: ['stubborn'], pron: 'stá-bern', category: 'core_concepts', partOfSpeech: 'adjective', level: 'B2', exampleEn: 'He is too stubborn to ask for directions.', exampleEs: 'Es demasiado cabezota para pedir indicaciones.' },
  { id: 'w-b2-34', es: 'agotado / rendido', en: 'exhausted', acceptedAnswers: ['exhausted'], pron: 'ig-sós-tid', category: 'core_concepts', partOfSpeech: 'adjective', level: 'B2', exampleEn: 'I was exhausted after working a double shift.', exampleEs: 'Estaba agotado tras hacer un doble turno.' },
  { id: 'w-b2-35', es: 'sensato / prudente', en: 'sensible', acceptedAnswers: ['sensible'], pron: 'sén-si-bol', category: 'core_concepts', partOfSpeech: 'adjective', level: 'B2', exampleEn: 'Saving a little each month is a sensible move.', exampleEs: 'Ahorrar un poco cada mes es una decisión sensata.' },
  { id: 'w-b2-36', es: 'sensible / susceptible', en: 'sensitive', acceptedAnswers: ['sensitive'], pron: 'sén-si-tiv', category: 'core_concepts', partOfSpeech: 'adjective', level: 'B2', exampleEn: 'Be careful; he is quite sensitive to criticism.', exampleEs: 'Ten cuidado; es bastante sensible a las críticas.' },
  { id: 'w-b2-37', es: 'en realidad / de hecho', en: 'actually', acceptedAnswers: ['actually'], pron: 'ák-chu-a-li', category: 'core_concepts', partOfSpeech: 'connector', level: 'B2', exampleEn: 'I thought it was far, but it is actually close.', exampleEs: 'Pensaba que estaba lejos, pero en realidad está cerca.' },
  { id: 'w-b2-38', es: 'al final / con el tiempo', en: 'eventually', acceptedAnswers: ['eventually'], pron: 'i-vén-chu-a-li', category: 'core_concepts', partOfSpeech: 'connector', level: 'B2', exampleEn: 'We waited an hour and eventually got a seat.', exampleEs: 'Esperamos una hora y al final conseguimos sitio.' },
  { id: 'w-b2-39', es: 'minucioso / completo', en: 'thorough', acceptedAnswers: ['thorough'], pron: 'zá-ra', category: 'core_concepts', partOfSpeech: 'adjective', level: 'B2', exampleEn: 'The mechanic did a thorough check before the trip.', exampleEs: 'El mecánico hizo una revisión minuciosa antes del viaje.' },
  { id: 'w-b2-40', es: 'consciente (de)', en: 'aware', acceptedAnswers: ['aware'], pron: 'a-uér', category: 'core_concepts', partOfSpeech: 'adjective', level: 'B2', exampleEn: 'Are you aware of the changes to the timetable?', exampleEs: '¿Eres consciente de los cambios en el horario?' },

  // ---- Vida en UK B2 (6) ----
  { id: 'w-b2-41', es: 'trayecto al trabajo', en: 'commute', acceptedAnswers: ['commute'], pron: 'ko-miút', category: 'uk_life', partOfSpeech: 'noun', level: 'B2', exampleEn: 'My daily commute takes forty minutes by train.', exampleEs: 'Mi trayecto diario al trabajo dura cuarenta minutos en tren.' },
  { id: 'w-b2-42', es: 'hipoteca', en: 'mortgage', acceptedAnswers: ['mortgage'], pron: 'mór-guich', category: 'uk_life', partOfSpeech: 'noun', level: 'B2', exampleEn: 'They saved for years to get a mortgage.', exampleEs: 'Ahorraron durante años para conseguir una hipoteca.' },
  { id: 'w-b2-43', es: 'descubierto bancario', en: 'overdraft', acceptedAnswers: ['overdraft'], pron: 'óu-ver-draft', category: 'uk_life', partOfSpeech: 'noun', level: 'B2', exampleEn: 'Try not to go into your overdraft every month.', exampleEs: 'Intenta no entrar en descubierto bancario cada mes.' },
  { id: 'w-b2-44', es: 'contrato de alquiler', en: 'tenancy', acceptedAnswers: ['tenancy'], pron: 'té-nan-si', category: 'uk_life', partOfSpeech: 'noun', level: 'B2', exampleEn: 'Our twelve-month tenancy ends in September.', exampleEs: 'Nuestro contrato de alquiler de doce meses acaba en septiembre.' },
  { id: 'w-b2-45', es: 'despido por recorte', en: 'redundancy', acceptedAnswers: ['redundancy'], pron: 'ri-dán-dan-si', category: 'uk_life', partOfSpeech: 'noun', level: 'B2', exampleEn: 'He received redundancy pay after the closure.', exampleEs: 'Recibió una indemnización por despido tras el cierre.' },
  { id: 'w-b2-46', es: 'ticket / recibo', en: 'receipt', acceptedAnswers: ['receipt'], pron: 'ri-sít', category: 'uk_life', partOfSpeech: 'noun', level: 'B2', exampleEn: 'Keep the receipt in case you want a refund.', exampleEs: 'Guarda el recibo por si quieres un reembolso.' },

  // ---- Verbos en pasado B2 (4) ----
  { id: 'w-b2-47', es: 'cogió / pilló (pasado de catch)', en: 'caught', acceptedAnswers: ['caught'], pron: 'kót', category: 'past_verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'I caught the early bus just in time.', exampleEs: 'Cogí el autobús temprano justo a tiempo.' },
  { id: 'w-b2-48', es: 'enseñó (pasado de teach)', en: 'taught', acceptedAnswers: ['taught'], pron: 'tót', category: 'past_verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'That job taught me how to stay calm under pressure.', exampleEs: 'Ese trabajo me enseñó a mantener la calma bajo presión.' },
  { id: 'w-b2-49', es: 'surgió (pasado de arise)', en: 'arose', acceptedAnswers: ['arose'], pron: 'a-róus', category: 'past_verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'A new problem arose during the final test.', exampleEs: 'Surgió un nuevo problema durante la prueba final.' },
  { id: 'w-b2-50', es: 'gestionó / trató (pasado de deal)', en: 'dealt', acceptedAnswers: ['dealt'], pron: 'délt', category: 'past_verbs', partOfSpeech: 'verb', level: 'B2', exampleEn: 'She dealt with the angry customer very well.', exampleEs: 'Gestionó muy bien al cliente enfadado.' }
];

export const DICTIONARY_WORDS: DictionaryWord[] = [
  ...BASE_DICTIONARY_WORDS.map((word) => ({
    ...word,
    level: (B2_EXISTING_IDS.has(word.id)
      ? 'B2'
      : B1_EXISTING_IDS.has(word.id)
        ? 'B1'
        : 'A2') as DictionaryLevel
  })),
  ...B2_EXPANSION_WORDS
];

// ==================== ALMACENAMIENTO DE PALABRAS CREADAS POR IA ====================
const CUSTOM_DICT_KEY = 'uk_street_custom_dict_words_v1';

export function loadCustomDictionaryWords(): DictionaryWord[] {
  try {
    const raw = localStorage.getItem(CUSTOM_DICT_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveCustomDictionaryWords(words: DictionaryWord[]): void {
  localStorage.setItem(CUSTOM_DICT_KEY, JSON.stringify(words));
}

export function appendCustomDictionaryWords(newWords: DictionaryWord[]): DictionaryWord[] {
  const existing = loadCustomDictionaryWords();
  const existingEn = new Set(existing.map((w) => w.en.toLowerCase().trim()));
  const filteredNew = newWords.filter((w) => !existingEn.has(w.en.toLowerCase().trim()));
  const merged = [...filteredNew, ...existing];
  saveCustomDictionaryWords(merged);
  return merged;
}

