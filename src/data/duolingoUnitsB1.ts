import { DuolingoUnit } from '../types/duolingo';

export const DUOLINGO_UNITS_B1: DuolingoUnit[] = [
  // ==================== UNIDAD 1 (B1) ====================
  {
    id: 'u1-b1-past',
    section: 'B1',
    number: 1,
    title: 'Pasados y experiencias',
    subtitle: 'Past Simple, Continuous, Present Perfect y used to',
    description: 'Cuenta lo que te pasó ayer, lo que llevas tiempo haciendo y cómo era tu rutina antes.',
    accentTone: 'pine',
    lessons: [
      {
        id: 'l1-1',
        unitId: 'u1-b1-past',
        number: 1,
        title: 'Acciones que se cortan',
        subtitle: 'Past Simple vs Past Continuous',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l1-1-e1',
            type: 'word_bank',
            promptEs: 'Mientras caminaba a casa, empezó a llover.',
            answerEn: 'While I was walking home it started raining',
            acceptedAnswers: ['While I was walking home it started to rain'],
            tiles: ['While', 'I', 'was', 'walking', 'home', 'it', 'started', 'raining', 'walked', 'rain'],
            hintEs: 'While + Past Continuous, Past Simple',
            explanationEs: 'La acción larga (fondo) va con "was walking" y la interrupción con "started".'
          },
          {
            id: 'l1-1-e2',
            type: 'select_card',
            promptEn: 'We were having dinner when the lights ___ out.',
            cueEs: 'apagarse de repente',
            options: ['went', 'were going', 'have gone', 'go'],
            answer: 'went',
            explanationEs: 'El corte de luz interrumpe la cena: Past Simple (went).'
          },
          {
            id: 'l1-1-e3',
            type: 'match_pairs',
            promptEs: 'Empareja cada verbo en pasado con su significado',
            pairs: [
              { en: 'went', es: 'fui / fue' },
              { en: 'bought', es: 'compré' },
              { en: 'caught', es: 'cogí / pillé' },
              { en: 'thought', es: 'pensé' }
            ],
            explanationEs: 'Cuatro pasados irregulares clave; tres terminan en -GHT.'
          },
          {
            id: 'l1-1-e4',
            type: 'listen',
            audioTextEn: 'I left my keys on the kitchen table',
            translationEs: 'Me dejé las llaves en la mesa de la cocina.',
            tiles: ['I', 'left', 'my', 'keys', 'on', 'the', 'kitchen', 'table', 'forgot', 'door'],
            explanationEs: 'Con lugar concreto se dice "left my keys on..." (no forgot).'
          },
          {
            id: 'l1-1-e5',
            type: 'speak',
            sentenceEn: 'I was waiting for the bus when I saw you.',
            translationEs: 'Estaba esperando el autobús cuando te vi.',
            tipEs: 'Enlaza "waiting for the" y marca bien la /s/ de "bus".'
          },
          {
            id: 'l1-1-e6',
            type: 'translate_type',
            promptEs: 'Ayer no dormí bien.',
            acceptedAnswers: ["I didn't sleep well yesterday", 'I did not sleep well yesterday', 'Yesterday I did not sleep well', "Yesterday I didn't sleep well"],
            idealAnswerEn: "I didn't sleep well yesterday",
            hintEs: "Usa didn't + verbo en forma base.",
            explanationEs: 'Con didn\'t el verbo principal va en infinitivo (sleep, nunca slept).'
          }
        ]
      },
      {
        id: 'l1-2',
        unitId: 'u1-b1-past',
        number: 2,
        title: 'Desde entonces hasta hoy',
        subtitle: 'Present Perfect: for, since, yet',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l1-2-e1',
            type: 'select_card',
            promptEn: 'I ___ in Bristol for two years now.',
            cueEs: 'llevo dos años viviendo',
            options: ['have lived', 'live', 'am living', 'lived'],
            answer: 'have lived',
            explanationEs: 'En inglés no se usa presente para "llevo X tiempo": va con Present Perfect.'
          },
          {
            id: 'l1-2-e2',
            type: 'word_bank',
            promptEs: 'Todavía no he terminado el informe.',
            answerEn: 'I have not finished the report yet',
            tiles: ['I', 'have', 'not', 'finished', 'the', 'report', 'yet', 'already', 'did', 'finish'],
            explanationEs: 'Yet va al final de negativas y preguntas.'
          },
          {
            id: 'l1-2-e3',
            type: 'listen',
            audioTextEn: 'Have you ever visited Scotland',
            translationEs: '¿Has visitado Escocia alguna vez?',
            tiles: ['Have', 'you', 'ever', 'visited', 'Scotland', 'Did', 'never', 'been'],
            explanationEs: 'Present Perfect + ever pregunta por experiencias de vida.'
          },
          {
            id: 'l1-2-e4',
            type: 'match_pairs',
            promptEs: 'Une cada marcador con su uso',
            pairs: [
              { en: 'for three days', es: 'duración' },
              { en: 'since Monday', es: 'punto de inicio' },
              { en: 'already', es: 'ya (afirmativa)' },
              { en: 'yet', es: 'todavía no / ¿ya?' }
            ],
            explanationEs: 'For = cuánto tiempo; since = desde cuándo.'
          },
          {
            id: 'l1-2-e5',
            type: 'speak',
            sentenceEn: 'She has just sent me a message.',
            translationEs: 'Me acaba de mandar un mensaje.',
            tipEs: 'Just va entre "has" y el participio "sent".'
          },
          {
            id: 'l1-2-e6',
            type: 'translate_type',
            promptEs: 'Nunca he estado en Londres.',
            acceptedAnswers: ['I have never been to London', "I've never been to London"],
            idealAnswerEn: "I've never been to London",
            hintEs: 'Usa been to (no been in).',
            explanationEs: 'Para experiencias de viaje se dice "been to", nunca "been in".'
          }
        ]
      },
      {
        id: 'l1-3',
        unitId: 'u1-b1-past',
        number: 3,
        title: 'Cuando era pequeño',
        subtitle: 'Hábitos pasados con used to',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l1-3-e1',
            type: 'word_bank',
            promptEs: 'De pequeño solía jugar al fútbol.',
            answerEn: 'As a child I used to play football',
            tiles: ['As', 'a', 'child', 'I', 'used', 'to', 'play', 'football', 'playing', 'use'],
            explanationEs: 'Used to + infinitivo = hábito pasado que ya no haces.'
          },
          {
            id: 'l1-3-e2',
            type: 'select_card',
            promptEn: 'Did you ___ to live near the sea?',
            cueEs: '¿solías vivir?',
            options: ['use', 'used', 'using', 'uses'],
            answer: 'use',
            explanationEs: 'Detrás de did / didn\'t se escribe "use to" (sin -d).'
          },
          {
            id: 'l1-3-e3',
            type: 'match_pairs',
            promptEs: 'Empareja expresiones de pasado',
            pairs: [
              { en: 'used to be', es: 'solía ser' },
              { en: 'back then', es: 'en aquel entonces' },
              { en: 'no longer', es: 'ya no' },
              { en: 'every summer', es: 'todos los veranos' }
            ],
            explanationEs: 'Muy útiles para contar recuerdos de infancia.'
          },
          {
            id: 'l1-3-e4',
            type: 'listen',
            audioTextEn: 'That bakery used to be a bookshop',
            translationEs: 'Esa panadería solía ser una librería.',
            tiles: ['That', 'bakery', 'used', 'to', 'be', 'a', 'bookshop', 'library', 'was'],
            explanationEs: 'Bookshop = tienda de libros (library es biblioteca).'
          },
          {
            id: 'l1-3-e5',
            type: 'speak',
            sentenceEn: 'I used to wake up much later.',
            translationEs: 'Solía despertarme mucho más tarde.',
            tipEs: 'Used to suena /júːs tuː/, con la d casi muda.'
          },
          {
            id: 'l1-3-e6',
            type: 'translate_type',
            promptEs: 'No solía gustarme el café.',
            acceptedAnswers: ["I didn't use to like coffee", 'I did not use to like coffee', "I didn't used to like coffee"],
            idealAnswerEn: "I didn't use to like coffee",
            hintEs: "I didn't use to...",
            explanationEs: 'En negativa se usa "didn\'t use to" + infinitivo.'
          }
        ]
      },
      {
        id: 'l1-4',
        unitId: 'u1-b1-past',
        number: 4,
        title: 'Repaso de pasados',
        subtitle: 'Past Perfect básico + mezcla',
        level: 'B1',
        xpReward: 25,
        exercises: [
          {
            id: 'l1-4-e1',
            type: 'select_card',
            promptEn: 'By the time we arrived, the train ___ .',
            cueEs: 'ya se había ido',
            options: ['had left', 'left', 'has left', 'was leaving'],
            answer: 'had left',
            explanationEs: 'Past Perfect (had + participio) indica lo que pasó antes de otro pasado.'
          },
          {
            id: 'l1-4-e2',
            type: 'word_bank',
            promptEs: 'Llevo tres meses estudiando inglés.',
            answerEn: 'I have been studying English for three months',
            tiles: ['I', 'have', 'been', 'studying', 'English', 'for', 'three', 'months', 'since', 'am'],
            explanationEs: 'Present Perfect Continuous resalta duración y actividad reciente.'
          },
          {
            id: 'l1-4-e3',
            type: 'listen',
            audioTextEn: 'We caught the last train home',
            translationEs: 'Cogimos el último tren a casa.',
            tiles: ['We', 'caught', 'the', 'last', 'train', 'home', 'missed', 'bus', 'to'],
            explanationEs: 'Con "home" después de train/go no hace falta "to".'
          },
          {
            id: 'l1-4-e4',
            type: 'match_pairs',
            promptEs: 'Une participios irregulares',
            pairs: [
              { en: 'written', es: 'escrito' },
              { en: 'seen', es: 'visto' },
              { en: 'spoken', es: 'hablado' },
              { en: 'forgotten', es: 'olvidado' }
            ],
            explanationEs: 'Observa las dobles consonantes en written y forgotten.'
          },
          {
            id: 'l1-4-e5',
            type: 'speak',
            sentenceEn: 'I had never seen so much rain.',
            translationEs: 'Nunca había visto tanta lluvia.',
            tipEs: 'Contrasta bien "had never" y alarga la vocal de "seen".'
          },
          {
            id: 'l1-4-e6',
            type: 'translate_type',
            promptEs: 'Cuando llegué, ella ya se había ido.',
            acceptedAnswers: ['When I arrived she had already left', "When I arrived she'd already left", 'She had already left when I arrived'],
            idealAnswerEn: 'When I arrived, she had already left',
            hintEs: 'Usa had already left.',
            explanationEs: 'La acción previa (irse) va en Past Perfect.'
          }
        ]
      }
    ]
  },

  // ==================== UNIDAD 2 (B1) ====================
  {
    id: 'u2-b1-modals',
    section: 'B1',
    number: 2,
    title: 'Planes, modales y vida diaria',
    subtitle: 'Futuros, obligación, comparativos y UK',
    description: 'Habla de tus planes, normas, consejos y situaciones reales del día a día.',
    accentTone: 'accent',
    lessons: [
      {
        id: 'l2-1',
        unitId: 'u2-b1-modals',
        number: 1,
        title: 'Futuro sin liarse',
        subtitle: 'will, going to y Present Continuous',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l2-1-e1',
            type: 'select_card',
            promptEn: 'I’ll text you as soon as I ___ home.',
            cueEs: 'cuando llegue a casa',
            options: ['get', 'will get', 'got', 'am getting'],
            answer: 'get',
            explanationEs: 'Tras "as soon as", "when" o "until" con sentido futuro va Present Simple.'
          },
          {
            id: 'l2-1-e2',
            type: 'word_bank',
            promptEs: 'Esta noche vamos a cenar fuera.',
            answerEn: 'We are going to eat out tonight',
            tiles: ['We', 'are', 'going', 'to', 'eat', 'out', 'tonight', 'will', 'in', 'tomorrow'],
            explanationEs: 'Going to expresa un plan ya decidido.'
          },
          {
            id: 'l2-1-e3',
            type: 'listen',
            audioTextEn: 'I am meeting Sarah at six tomorrow',
            translationEs: 'He quedado con Sarah mañana a las seis.',
            tiles: ['I', 'am', 'meeting', 'Sarah', 'at', 'six', 'tomorrow', 'will', 'meet', 'on'],
            explanationEs: 'Present Continuous se usa para citas ya fijadas con hora.'
          },
          {
            id: 'l2-1-e4',
            type: 'match_pairs',
            promptEs: 'Une cada forma futura con su intención',
            pairs: [
              { en: "I'll help you", es: 'decisión espontánea' },
              { en: "I'm going to save", es: 'plan / intención' },
              { en: "I'm flying Friday", es: 'cita confirmada' },
              { en: 'The train leaves at 8', es: 'horario oficial' }
            ],
            explanationEs: 'Cuatro formas distintas de hablar del futuro en B1.'
          },
          {
            id: 'l2-1-e5',
            type: 'speak',
            sentenceEn: "I'll give you a call tonight.",
            translationEs: 'Te pegaré una llamada esta noche.',
            tipEs: 'Give you a call suena muy natural en UK.'
          },
          {
            id: 'l2-1-e6',
            type: 'translate_type',
            promptEs: 'Creo que mañana va a llover.',
            acceptedAnswers: ['I think it is going to rain tomorrow', "I think it's going to rain tomorrow", 'I think it will rain tomorrow', "I think it'll rain tomorrow"],
            idealAnswerEn: "I think it's going to rain tomorrow",
            hintEs: 'Predicción con think.',
            explanationEs: 'Con predicciones puedes usar "going to" o "will".'
          }
        ]
      },
      {
        id: 'l2-2',
        unitId: 'u2-b1-modals',
        number: 2,
        title: 'Normas y consejos',
        subtitle: 'have to, mustn’t y should',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l2-2-e1',
            type: 'select_card',
            promptEn: 'You ___ wear a suit; it is a casual Friday.',
            cueEs: 'no hace falta',
            options: ["don't have to", "mustn't", "shouldn't", "can't"],
            answer: "don't have to",
            explanationEs: 'Don\'t have to = no es obligatorio. Mustn\'t = está prohibido.'
          },
          {
            id: 'l2-2-e2',
            type: 'word_bank',
            promptEs: 'No debes olvidar tu pasaporte.',
            answerEn: 'You must not forget your passport',
            tiles: ['You', 'must', 'not', 'forget', 'your', 'passport', 'do', 'to', 'leave'],
            explanationEs: 'Must not (mustn\'t) expresa prohibición o advertencia fuerte.'
          },
          {
            id: 'l2-2-e3',
            type: 'match_pairs',
            promptEs: 'Empareja modales',
            pairs: [
              { en: "don't have to", es: 'no es necesario' },
              { en: "mustn't", es: 'está prohibido' },
              { en: 'should', es: 'deberías (consejo)' },
              { en: 'be able to', es: 'ser capaz de' }
            ],
            explanationEs: 'La diferencia mustn\'t vs don\'t have to es clásica de B1.'
          },
          {
            id: 'l2-2-e4',
            type: 'listen',
            audioTextEn: 'You should check the contract twice',
            translationEs: 'Deberías revisar el contrato dos veces.',
            tiles: ['You', 'should', 'check', 'the', 'contract', 'twice', 'must', 'once'],
            explanationEs: 'Should es la forma más natural de aconsejar.'
          },
          {
            id: 'l2-2-e5',
            type: 'speak',
            sentenceEn: "You don't have to pay right now.",
            translationEs: 'No tienes que pagar ahora mismo.',
            tipEs: 'Pronuncia "don\'t" firme y enlaza "have to" como /hæftə/.'
          },
          {
            id: 'l2-2-e6',
            type: 'translate_type',
            promptEs: 'Deberías descansar más.',
            acceptedAnswers: ['You should rest more', 'You should get more rest', 'You ought to rest more'],
            idealAnswerEn: 'You should rest more',
            hintEs: 'Usa should.',
            explanationEs: 'Should + verbo base sin "to".'
          }
        ]
      },
      {
        id: 'l2-3',
        unitId: 'u2-b1-modals',
        number: 3,
        title: 'Comparar y medir',
        subtitle: 'Comparativos, much/many y few/little',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l2-3-e1',
            type: 'select_card',
            promptEn: 'How ___ time do we have left?',
            cueEs: 'incontable',
            options: ['much', 'many', 'few', 'several'],
            answer: 'much',
            explanationEs: 'Time (tiempo) es incontable → how much.'
          },
          {
            id: 'l2-3-e2',
            type: 'word_bank',
            promptEs: 'Este piso es mucho más cómodo que el otro.',
            answerEn: 'This flat is much more comfortable than the other one',
            tiles: ['This', 'flat', 'is', 'much', 'more', 'comfortable', 'than', 'the', 'other', 'one', 'very', 'comfortabler'],
            explanationEs: 'Con comparativos se usa "much" (nunca "very") y "more comfortable".'
          },
          {
            id: 'l2-3-e3',
            type: 'match_pairs',
            promptEs: 'Empareja cuantificadores',
            pairs: [
              { en: 'a few friends', es: 'unos pocos (contable)' },
              { en: 'a little milk', es: 'un poco (incontable)' },
              { en: 'not enough', es: 'no suficiente' },
              { en: 'too expensive', es: 'demasiado caro' }
            ],
            explanationEs: 'Few para contables plurales; little para incontables.'
          },
          {
            id: 'l2-3-e4',
            type: 'listen',
            audioTextEn: 'There is not enough room here',
            translationEs: 'No hay suficiente espacio aquí.',
            tiles: ['There', 'is', 'not', 'enough', 'room', 'here', 'many', 'a', 'rooms'],
            explanationEs: 'Room sin artículo significa espacio disponible.'
          },
          {
            id: 'l2-3-e5',
            type: 'speak',
            sentenceEn: 'The weather is worse than yesterday.',
            translationEs: 'El tiempo está peor que ayer.',
            tipEs: 'Worse /wɜːs/ es el comparativo irregular de bad.'
          },
          {
            id: 'l2-3-e6',
            type: 'translate_type',
            promptEs: 'Es más barato coger el tren.',
            acceptedAnswers: ['It is cheaper to take the train', "It's cheaper to take the train", 'It is cheaper to catch the train', "It's cheaper to catch the train"],
            idealAnswerEn: "It's cheaper to take the train",
            hintEs: "It's cheaper to...",
            explanationEs: 'Adjetivo corto (cheap) → cheaper + than / to + verbo.'
          }
        ]
      },
      {
        id: 'l2-4',
        unitId: 'u2-b1-modals',
        number: 4,
        title: 'Vida cotidiana en UK',
        subtitle: 'Piso, compras y transporte',
        level: 'B1',
        xpReward: 25,
        exercises: [
          {
            id: 'l2-4-e1',
            type: 'match_pairs',
            promptEs: 'Vocabulario británico imprescindible',
            pairs: [
              { en: 'queue', es: 'cola / fila' },
              { en: 'receipt', es: 'ticket de compra' },
              { en: 'landlord', es: 'casero' },
              { en: 'pavement', es: 'acera' }
            ],
            explanationEs: 'Cuatro palabras diarias en cualquier barrio del Reino Unido.'
          },
          {
            id: 'l2-4-e2',
            type: 'select_card',
            promptEn: 'Could I have the ___, please?',
            cueEs: 'la cuenta (restaurante/pub)',
            options: ['bill', 'recipe', 'salary', 'tip'],
            answer: 'bill',
            explanationEs: 'En UK se pide "the bill" (en EE. UU. check).'
          },
          {
            id: 'l2-4-e3',
            type: 'word_bank',
            promptEs: '¿Me puedes prestar diez libras hasta mañana?',
            answerEn: 'Could you lend me ten pounds until tomorrow',
            tiles: ['Could', 'you', 'lend', 'me', 'ten', 'pounds', 'until', 'tomorrow', 'borrow', 'untill'],
            explanationEs: 'Lend = prestar (tú me das). Until lleva UNA sola L.'
          },
          {
            id: 'l2-4-e4',
            type: 'listen',
            audioTextEn: 'Keep the receipt for a refund',
            translationEs: 'Guarda el ticket por si quieres un reembolso.',
            tiles: ['Keep', 'the', 'receipt', 'for', 'a', 'refund', 'recipe', 'ticket'],
            explanationEs: 'Receipt lleva P muda y EI tras la C.'
          },
          {
            id: 'l2-4-e5',
            type: 'speak',
            sentenceEn: 'Is the flat close to the station?',
            translationEs: '¿El piso está cerca de la estación?',
            tipEs: 'En "close" adjetivo la s suena /s/, no /z/.'
          },
          {
            id: 'l2-4-e6',
            type: 'translate_type',
            promptEs: 'Estoy haciendo cola fuera del banco.',
            acceptedAnswers: ['I am standing in the queue outside the bank', "I'm standing in the queue outside the bank", 'I am queuing outside the bank', "I'm queuing outside the bank", "I'm in the queue outside the bank"],
            idealAnswerEn: "I'm queuing outside the bank",
            hintEs: 'Usa queue o queuing.',
            explanationEs: 'En UK "queue" funciona tanto de sustantivo como de verbo.'
          }
        ]
      }
    ]
  },

  // ==================== UNIDAD 3 (B1+) ====================
  {
    id: 'u3-b1-cond',
    section: 'B1',
    number: 3,
    title: 'Condicionales y conectores',
    subtitle: '1.º/2.º condicional, despite, although e -ing/to',
    description: 'Da opiniones más ricas uniendo ideas con naturalidad y precisión.',
    accentTone: 'brass',
    lessons: [
      {
        id: 'l3-1',
        unitId: 'u3-b1-cond',
        number: 1,
        title: 'Si ocurre… / Si pudiera…',
        subtitle: '1st y 2nd Conditional',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l3-1-e1',
            type: 'select_card',
            promptEn: 'If it ___ tomorrow, we will stay inside.',
            cueEs: '1.er condicional',
            options: ['rains', 'will rain', 'rained', 'would rain'],
            answer: 'rains',
            explanationEs: 'En la parte de IF del primer condicional nunca va will.'
          },
          {
            id: 'l3-1-e2',
            type: 'word_bank',
            promptEs: 'Si yo fuera tú, aceptaría el trabajo.',
            answerEn: 'If I were you I would take the job',
            tiles: ['If', 'I', 'were', 'you', 'I', 'would', 'take', 'the', 'job', 'was', 'will'],
            explanationEs: 'Fórmula clásica para dar consejo: If I were you, I would…'
          },
          {
            id: 'l3-1-e3',
            type: 'listen',
            audioTextEn: 'Unless we leave now we will be late',
            translationEs: 'A menos que nos vayamos ahora llegaremos tarde.',
            tiles: ['Unless', 'we', 'leave', 'now', 'we', 'will', 'be', 'late', 'If', 'not'],
            explanationEs: 'Unless equivale a "if not" y lleva el verbo en afirmativo.'
          },
          {
            id: 'l3-1-e4',
            type: 'match_pairs',
            promptEs: 'Une conectores condicionales',
            pairs: [
              { en: 'unless', es: 'a menos que' },
              { en: 'in case', es: 'por si acaso' },
              { en: 'as long as', es: 'siempre que' },
              { en: 'if only', es: 'ojalá' }
            ],
            explanationEs: 'Elevan al instante cualquier texto de B1+.'
          },
          {
            id: 'l3-1-e5',
            type: 'speak',
            sentenceEn: 'If I had more time, I would cook more.',
            translationEs: 'Si tuviera más tiempo, cocinaría más.',
            tipEs: 'En "would" la L es muda: /wʊd/.'
          },
          {
            id: 'l3-1-e6',
            type: 'translate_type',
            promptEs: 'Lleva un abrigo por si hace frío.',
            acceptedAnswers: ['Take a coat in case it gets cold', 'Bring a coat in case it gets cold', 'Take a coat in case it is cold', "Take a coat in case it's cold"],
            idealAnswerEn: 'Take a coat in case it gets cold',
            hintEs: 'Usa in case + presente.',
            explanationEs: 'In case siempre va seguido de Present Simple cuando hablamos del futuro.'
          }
        ]
      },
      {
        id: 'l3-2',
        unitId: 'u3-b1-cond',
        number: 2,
        title: 'Aunque y a pesar de',
        subtitle: 'although vs despite',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l3-2-e1',
            type: 'select_card',
            promptEn: '___ the heavy rain, everyone turned up.',
            cueEs: 'a pesar de (+ sustantivo)',
            options: ['Despite', 'Although', 'Even though', 'However'],
            answer: 'Despite',
            explanationEs: 'Despite nunca lleva "of" y va con sustantivo o -ING.'
          },
          {
            id: 'l3-2-e2',
            type: 'word_bank',
            promptEs: 'Aunque estaba cansado, fui al gimnasio.',
            answerEn: 'Although I was tired I went to the gym',
            tiles: ['Although', 'I', 'was', 'tired', 'I', 'went', 'to', 'the', 'gym', 'Despite', 'being'],
            explanationEs: 'Although introduce una frase completa con sujeto y verbo.'
          },
          {
            id: 'l3-2-e3',
            type: 'match_pairs',
            promptEs: 'Une cada conector con lo que pide detrás',
            pairs: [
              { en: 'although', es: 'sujeto + verbo' },
              { en: 'despite', es: 'nombre / -ing (sin of)' },
              { en: 'in spite of', es: 'nombre / -ing (con of)' },
              { en: 'however,', es: 'va tras punto o coma' }
            ],
            explanationEs: 'Esta tabla evita el 80 % de los errores de B1 en Writing.'
          },
          {
            id: 'l3-2-e4',
            type: 'listen',
            audioTextEn: 'In spite of the delay we arrived calmly',
            translationEs: 'A pesar del retraso llegamos tranquilos.',
            tiles: ['In', 'spite', 'of', 'the', 'delay', 'we', 'arrived', 'calmly', 'Despite', 'although'],
            explanationEs: 'In spite of significa lo mismo que despite (y sí lleva "of").'
          },
          {
            id: 'l3-2-e5',
            type: 'speak',
            sentenceEn: 'Despite being late, she kept calm.',
            translationEs: 'A pesar de llegar tarde, mantuvo la calma.',
            tipEs: 'Despite /dɪˈspaɪt/ con acento en la segunda sílaba.'
          },
          {
            id: 'l3-2-e6',
            type: 'translate_type',
            promptEs: 'A pesar del tráfico, llegué a tiempo.',
            acceptedAnswers: ['Despite the traffic I arrived on time', 'In spite of the traffic I arrived on time', 'Despite the traffic I got there on time'],
            idealAnswerEn: 'Despite the traffic, I arrived on time',
            hintEs: 'Recuerda: despite SIN of.',
            explanationEs: 'On time = puntual (in time = con tiempo de sobra).'
          }
        ]
      },
      {
        id: 'l3-3',
        unitId: 'u3-b1-cond',
        number: 3,
        title: '¿Gerundio o TO?',
        subtitle: 'avoid/enjoy + -ing vs afford/decide + to',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l3-3-e1',
            type: 'select_card',
            promptEn: 'I avoid ___ during rush hour.',
            cueEs: 'evitar hacer algo',
            options: ['driving', 'to drive', 'drive', 'drove'],
            answer: 'driving',
            explanationEs: 'Avoid, enjoy, mind, finish y suggest siempre van con -ING.'
          },
          {
            id: 'l3-3-e2',
            type: 'word_bank',
            promptEs: 'No puedo permitirme comprar un coche nuevo.',
            answerEn: 'I cannot afford to buy a new car',
            tiles: ['I', 'cannot', 'afford', 'to', 'buy', 'a', 'new', 'car', 'buying', 'for'],
            explanationEs: 'Afford siempre lleva TO + infinitivo.'
          },
          {
            id: 'l3-3-e3',
            type: 'match_pairs',
            promptEs: 'Clasifica el patrón verbal',
            pairs: [
              { en: 'enjoy', es: 'gerundio (enjoy doing)' },
              { en: 'look forward to', es: 'to prep + -ING' },
              { en: 'afford', es: 'infinitivo (afford to do)' },
              { en: 'refuse', es: 'infinitivo (refuse to do)' }
            ],
            explanationEs: 'Cuidado con "look forward to": el "to" es preposición y pide -ING.'
          },
          {
            id: 'l3-3-e4',
            type: 'listen',
            audioTextEn: 'She suggested taking the earlier train',
            translationEs: 'Sugirió coger el tren más temprano.',
            tiles: ['She', 'suggested', 'taking', 'the', 'earlier', 'train', 'to', 'take', 'early'],
            explanationEs: 'Suggest + -ING (nunca "suggest me to take").'
          },
          {
            id: 'l3-3-e5',
            type: 'speak',
            sentenceEn: 'I am looking forward to seeing you.',
            translationEs: 'Tengo muchas ganas de verte.',
            tipEs: 'Imprescindible en emails y mensajes reales en UK.'
          },
          {
            id: 'l3-3-e6',
            type: 'translate_type',
            promptEs: '¿Te importa cerrar la ventana?',
            acceptedAnswers: ['Do you mind closing the window', 'Would you mind closing the window'],
            idealAnswerEn: 'Do you mind closing the window?',
            hintEs: 'Mind siempre lleva -ING.',
            explanationEs: 'Do you mind + -ing es la forma educada más común en UK.'
          }
        ]
      },
      {
        id: 'l3-4',
        unitId: 'u3-b1-cond',
        number: 4,
        title: 'Relativos y preposiciones',
        subtitle: 'whose, which, keen on, good at',
        level: 'B1',
        xpReward: 25,
        exercises: [
          {
            id: 'l3-4-e1',
            type: 'select_card',
            promptEn: 'That is the friend ___ sister lives in York.',
            cueEs: 'posesivo (cuyo/a)',
            options: ['whose', 'who', 'which', 'where'],
            answer: 'whose',
            explanationEs: 'Whose indica posesión (su hermana).'
          },
          {
            id: 'l3-4-e2',
            type: 'match_pairs',
            promptEs: 'Empareja adjetivo/verbo con su preposición',
            pairs: [
              { en: 'keen ___', es: 'on' },
              { en: 'good ___', es: 'at' },
              { en: 'interested ___', es: 'in' },
              { en: 'apologize ___', es: 'for' }
            ],
            explanationEs: 'Preposiciones fijas de uso diario.'
          },
          {
            id: 'l3-4-e3',
            type: 'word_bank',
            promptEs: 'Pido disculpas por llegar tan tarde.',
            answerEn: 'I apologize for arriving so late',
            tiles: ['I', 'apologize', 'for', 'arriving', 'so', 'late', 'to', 'arrive', 'very'],
            explanationEs: 'Tras una preposición (for) el verbo va siempre en -ING.'
          },
          {
            id: 'l3-4-e4',
            type: 'listen',
            audioTextEn: 'It was such a warm day',
            translationEs: 'Hizo un día tan cálido.',
            tiles: ['It', 'was', 'such', 'a', 'warm', 'day', 'so', 'very', 'hot'],
            explanationEs: 'Such + a/an + adjetivo + sustantivo (so solo con adjetivo).'
          },
          {
            id: 'l3-4-e5',
            type: 'speak',
            sentenceEn: 'He is really good at fixing bikes.',
            translationEs: 'Se le da muy bien arreglar bicis.',
            tipEs: 'Enlaza "good at fixing" sin pausa.'
          },
          {
            id: 'l3-4-e6',
            type: 'translate_type',
            promptEs: 'La película fue tan buena que la vi dos veces.',
            acceptedAnswers: ['The film was so good that I watched it twice', 'The movie was so good that I watched it twice', 'It was such a good film that I watched it twice'],
            idealAnswerEn: 'The film was so good that I watched it twice',
            hintEs: 'Usa so + adjetivo + that.',
            explanationEs: 'So + adjetivo (good) + that.'
          }
        ]
      }
    ]
  },

  // ==================== UNIDAD 4 (B1+) ====================
  {
    id: 'u4-b1-bridge',
    section: 'B1',
    number: 4,
    title: 'Phrasal verbs y salto a B2',
    subtitle: 'Phrasals B1, falsos amigos y pasiva',
    description: 'Domina las expresiones que separan el B1 escolar del inglés real.',
    accentTone: 'crimson',
    lessons: [
      {
        id: 'l4-1',
        unitId: 'u4-b1-bridge',
        number: 1,
        title: 'Phrasal verbs de calle',
        subtitle: 'call off, put off, find out, run out of',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l4-1-e1',
            type: 'match_pairs',
            promptEs: 'Empareja phrasal verbs esenciales',
            pairs: [
              { en: 'call off', es: 'cancelar' },
              { en: 'put off', es: 'posponer' },
              { en: 'turn down', es: 'rechazar' },
              { en: 'find out', es: 'averiguar' }
            ],
            explanationEs: 'Cuatro verbos que salen en cualquier conversación británica.'
          },
          {
            id: 'l4-1-e2',
            type: 'select_card',
            promptEn: 'We have ___ coffee; let us buy some.',
            cueEs: 'quedarse sin',
            options: ['run out of', 'put up with', 'given up', 'turned up'],
            answer: 'run out of',
            explanationEs: 'Run out of = agotarse por completo algo.'
          },
          {
            id: 'l4-1-e3',
            type: 'word_bank',
            promptEs: 'Me topé con un amigo en el parque.',
            answerEn: 'I ran into a friend in the park',
            tiles: ['I', 'ran', 'into', 'a', 'friend', 'in', 'the', 'park', 'out', 'freind'],
            explanationEs: 'Run into / bump into = encontrarse por casualidad.'
          },
          {
            id: 'l4-1-e4',
            type: 'listen',
            audioTextEn: 'Only five people turned up yesterday',
            translationEs: 'Solo cinco personas aparecieron ayer.',
            tiles: ['Only', 'five', 'people', 'turned', 'up', 'yesterday', 'down', 'poeple'],
            explanationEs: 'Turn up = presentarse en un sitio.'
          },
          {
            id: 'l4-1-e5',
            type: 'speak',
            sentenceEn: 'We had to call off the trip.',
            translationEs: 'Tuvimos que cancelar el viaje.',
            tipEs: 'Acentúa "OFF" un poco más que "call".'
          },
          {
            id: 'l4-1-e6',
            type: 'translate_type',
            promptEs: 'Mi coche se averió ayer.',
            acceptedAnswers: ['My car broke down yesterday', 'Yesterday my car broke down'],
            idealAnswerEn: 'My car broke down yesterday',
            hintEs: 'Pasado de break down.',
            explanationEs: 'Break down → broke down = averiarse.'
          }
        ]
      },
      {
        id: 'l4-2',
        unitId: 'u4-b1-bridge',
        number: 2,
        title: 'Falsos amigos',
        subtitle: 'actually, sensible, eventually, embarrassed',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l4-2-e1',
            type: 'select_card',
            promptEn: 'I thought it was hard, but it is ___ easy.',
            cueEs: 'en realidad',
            options: ['actually', 'currently', 'eventually', 'sensibly'],
            answer: 'actually',
            explanationEs: 'Actually = en realidad. Currently = actualmente.'
          },
          {
            id: 'l4-2-e2',
            type: 'match_pairs',
            promptEs: 'Caza el significado real',
            pairs: [
              { en: 'sensible', es: 'sensato / prudente' },
              { en: 'eventually', es: 'al final' },
              { en: 'pretend', es: 'fingir' },
              { en: 'embarrassed', es: 'avergonzado' }
            ],
            explanationEs: 'Evita traducirlos literalmente desde el español.'
          },
          {
            id: 'l4-2-e3',
            type: 'word_bank',
            promptEs: 'Por favor recuérdame llamar al casero.',
            answerEn: 'Please remind me to call the landlord',
            tiles: ['Please', 'remind', 'me', 'to', 'call', 'the', 'landlord', 'remember', 'calling'],
            explanationEs: 'Remind = recordarle algo a otra persona.'
          },
          {
            id: 'l4-2-e4',
            type: 'listen',
            audioTextEn: 'She earns a good salary in Leeds',
            translationEs: 'Gana un buen sueldo en Leeds.',
            tiles: ['She', 'earns', 'a', 'good', 'salary', 'in', 'Leeds', 'wins', 'gains'],
            explanationEs: 'Earn = ganar dinero trabajando (nunca win money).'
          },
          {
            id: 'l4-2-e5',
            type: 'speak',
            sentenceEn: 'That was a very sensible decision.',
            translationEs: 'Esa fue una decisión muy sensata.',
            tipEs: 'Sensible = sensata; sensitive = susceptible.'
          },
          {
            id: 'l4-2-e6',
            type: 'translate_type',
            promptEs: 'Perdí el último autobús.',
            acceptedAnswers: ['I missed the last bus'],
            idealAnswerEn: 'I missed the last bus',
            hintEs: 'Para transporte se usa miss.',
            explanationEs: 'Miss = perder un transporte (lose = perder un objeto).'
          }
        ]
      },
      {
        id: 'l4-3',
        unitId: 'u4-b1-bridge',
        number: 3,
        title: 'Pasiva e indirecto',
        subtitle: 'was built, said she would',
        level: 'B1',
        xpReward: 20,
        exercises: [
          {
            id: 'l4-3-e1',
            type: 'select_card',
            promptEn: 'This bridge ___ more than a century ago.',
            cueEs: 'fue construido',
            options: ['was built', 'built', 'has built', 'is build'],
            answer: 'was built',
            explanationEs: 'Voz pasiva en pasado: was/were + participio.'
          },
          {
            id: 'l4-3-e2',
            type: 'word_bank',
            promptEs: 'Dijo que me llamaría mañana.',
            answerEn: 'He said he would call me tomorrow',
            tiles: ['He', 'said', 'he', 'would', 'call', 'me', 'tomorrow', 'told', 'will'],
            explanationEs: 'Say no lleva persona directa; told sí (he told me).'
          },
          {
            id: 'l4-3-e3',
            type: 'listen',
            audioTextEn: 'Our parcel was delivered this morning',
            translationEs: 'Nuestro paquete fue entregado esta mañana.',
            tiles: ['Our', 'parcel', 'was', 'delivered', 'this', 'morning', 'were', 'deliver'],
            explanationEs: 'Pasiva muy habitual en emails de compras UK.'
          },
          {
            id: 'l4-3-e4',
            type: 'match_pairs',
            promptEs: 'Cambio en estilo indirecto',
            pairs: [
              { en: 'will', es: 'would' },
              { en: 'can', es: 'could' },
              { en: 'am going to', es: 'was going to' },
              { en: 'here', es: 'there' }
            ],
            explanationEs: 'Un paso atrás en el tiempo verbal al contar lo dicho.'
          },
          {
            id: 'l4-3-e5',
            type: 'speak',
            sentenceEn: 'My bike was stolen outside the station.',
            translationEs: 'Me robaron la bici fuera de la estación.',
            tipEs: 'Steal se usa para objetos; rob para lugares/personas.'
          },
          {
            id: 'l4-3-e6',
            type: 'translate_type',
            promptEs: 'El partido fue cancelado por la lluvia.',
            acceptedAnswers: ['The match was cancelled because of the rain', 'The match was canceled because of the rain', 'The match was called off because of the rain'],
            idealAnswerEn: 'The match was cancelled because of the rain',
            hintEs: 'Usa was cancelled / called off.',
            explanationEs: 'En británico "cancelled" suele llevar dos L.'
          }
        ]
      },
      {
        id: 'l4-4',
        unitId: 'u4-b1-bridge',
        number: 4,
        title: 'Control final B1 → B2',
        subtitle: 'Mezcla completa de nivel B1+',
        level: 'B1',
        xpReward: 30,
        exercises: [
          {
            id: 'l4-4-e1',
            type: 'word_bank',
            promptEs: 'No te olvides de llevar tu billete.',
            answerEn: 'Do not forget to bring your ticket',
            tiles: ['Do', 'not', 'forget', 'to', 'bring', 'your', 'ticket', 'bringing', 'take'],
            explanationEs: 'Forget + TO = no olvidar hacer una acción pendiente.'
          },
          {
            id: 'l4-4-e2',
            type: 'select_card',
            promptEn: 'You have not seen my keys, ___?',
            cueEs: 'question tag',
            options: ['have you', "haven't you", 'did you', 'do you'],
            answer: 'have you',
            explanationEs: 'Principal negativa → coletilla afirmativa con el mismo auxiliar.'
          },
          {
            id: 'l4-4-e3',
            type: 'match_pairs',
            promptEs: 'Revisión rápida B1+',
            pairs: [
              { en: 'make a mistake', es: 'cometer un error' },
              { en: 'do a favour', es: 'hacer un favor' },
              { en: 'get over', es: 'superar algo' },
              { en: 'set off', es: 'salir de viaje' }
            ],
            explanationEs: 'Base sólida lista para despegar hacia B2.'
          },
          {
            id: 'l4-4-e4',
            type: 'listen',
            audioTextEn: 'Although it rained we had fun',
            translationEs: 'Aunque llovió nos divertimos.',
            tiles: ['Although', 'it', 'rained', 'we', 'had', 'fun', 'Despite', 'funny'],
            explanationEs: 'Have fun = divertirse (funny = gracioso).'
          },
          {
            id: 'l4-4-e5',
            type: 'speak',
            sentenceEn: 'I am ready to move up to B2.',
            translationEs: 'Estoy listo para subir a B2.',
            tipEs: '¡Enhorabuena! Aquí empieza el bloque B2.'
          },
          {
            id: 'l4-4-e6',
            type: 'translate_type',
            promptEs: 'Necesito mejorar mi inglés escrito.',
            acceptedAnswers: ['I need to improve my written English', 'I need to improve my writing'],
            idealAnswerEn: 'I need to improve my written English',
            hintEs: 'English siempre con mayúscula.',
            explanationEs: 'Los idiomas siempre llevan mayúscula inicial en inglés.'
          }
        ]
      }
    ]
  }
];
