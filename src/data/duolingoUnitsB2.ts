import { DuolingoUnit } from '../types/duolingo';

export const DUOLINGO_UNITS_B2: DuolingoUnit[] = [
  // ==================== UNIDAD 5 (B2) ====================
  {
    id: 'u5-b2-hypo',
    section: 'B2',
    number: 5,
    title: 'Hipótesis y arrepentimientos',
    subtitle: '3rd & mixed conditionals, wish y modales pasados',
    description: 'Habla de lo que habría pasado y deduce qué ocurrió en el pasado.',
    accentTone: 'pine',
    lessons: [
      {
        id: 'l5-1',
        unitId: 'u5-b2-hypo',
        number: 1,
        title: 'Si hubiera salido antes…',
        subtitle: '3rd & Mixed Conditionals',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l5-1-e1',
            type: 'select_card',
            promptEn: 'If she ___ earlier, she would not have missed it.',
            cueEs: '3.er condicional',
            options: ['had left', 'left', 'would leave', 'has left'],
            answer: 'had left',
            explanationEs: '3.er condicional: IF + Past Perfect, would have + participio.'
          },
          {
            id: 'l5-1-e2',
            type: 'word_bank',
            promptEs: 'Si hubiera ahorrado dinero, ahora viviría en Madrid.',
            answerEn: 'If I had saved money I would live in Madrid now',
            tiles: ['If', 'I', 'had', 'saved', 'money', 'I', 'would', 'live', 'in', 'Madrid', 'now', 'have', 'lived'],
            explanationEs: 'Condicional mixto: causa en pasado (had saved) + consecuencia hoy (would live).'
          },
          {
            id: 'l5-1-e3',
            type: 'match_pairs',
            promptEs: 'Identifica el tipo de condicional',
            pairs: [
              { en: 'If I see him, I will tell him', es: '1.º (posible)' },
              { en: 'If I saw him, I would tell him', es: '2.º (hipotético)' },
              { en: 'If I had seen him, I would have…', es: '3.º (pasado)' },
              { en: 'If I had listened, I would be…', es: 'Mixto' }
            ],
            explanationEs: 'Dominar los 4 te da fluidez real en B2.'
          },
          {
            id: 'l5-1-e4',
            type: 'listen',
            audioTextEn: 'We would have finished sooner with help',
            translationEs: 'Habríamos terminado antes con ayuda.',
            tiles: ['We', 'would', 'have', 'finished', 'sooner', 'with', 'help', 'had', 'finish'],
            explanationEs: 'En habla rápida "would have" suena /ˈwʊdəv/.'
          },
          {
            id: 'l5-1-e5',
            type: 'speak',
            sentenceEn: 'If I had known, I would have called.',
            translationEs: 'Si lo hubiera sabido, habría llamado.',
            tipEs: 'No pronuncies la k de "known" ni la l de "would".'
          },
          {
            id: 'l5-1-e6',
            type: 'translate_type',
            promptEs: 'Si hubiera estudiado más, habría aprobado.',
            acceptedAnswers: ['If I had studied more I would have passed', "If I'd studied more I would have passed", "If I had studied more I'd have passed"],
            idealAnswerEn: 'If I had studied more, I would have passed',
            hintEs: 'IF + had studied, would have passed.',
            explanationEs: 'La forma más clásica del 3.er condicional.'
          }
        ]
      },
      {
        id: 'l5-2',
        unitId: 'u5-b2-hypo',
        number: 2,
        title: 'Ojalá y ya va siendo hora',
        subtitle: 'wish, if only, high time y would rather',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l5-2-e1',
            type: 'select_card',
            promptEn: "It's high time we ___ a proper backup.",
            cueEs: 'ya va siendo hora de que…',
            options: ['made', 'make', 'will make', 'have made'],
            answer: 'made',
            explanationEs: "Tras It's (high) time + sujeto siempre va Past Simple."
          },
          {
            id: 'l5-2-e2',
            type: 'word_bank',
            promptEs: 'Preferiría que no se lo dijeras a nadie.',
            answerEn: 'I would rather you did not tell anyone',
            tiles: ['I', 'would', 'rather', 'you', 'did', 'not', 'tell', 'anyone', 'do', 'told'],
            explanationEs: 'Would rather + otro sujeto pide Past Simple (did not tell).'
          },
          {
            id: 'l5-2-e3',
            type: 'listen',
            audioTextEn: 'I wish I had listened to her advice',
            translationEs: 'Ojalá hubiera escuchado su consejo.',
            tiles: ['I', 'wish', 'I', 'had', 'listened', 'to', 'her', 'advice', 'have', 'advices'],
            explanationEs: 'Wish + Past Perfect expresa arrepentimiento pasado.'
          },
          {
            id: 'l5-2-e4',
            type: 'match_pairs',
            promptEs: 'Une cada estructura con su matiz',
            pairs: [
              { en: 'I wish I had a car', es: 'deseo presente' },
              { en: 'I wish I had saved', es: 'lamento pasado' },
              { en: 'I wish it would stop', es: 'queja / molestia' },
              { en: "It's high time we left", es: 'ya es hora' }
            ],
            explanationEs: 'Cada tiempo verbal detrás de wish cambia el sentido.'
          },
          {
            id: 'l5-2-e5',
            type: 'speak',
            sentenceEn: 'If only we had booked earlier.',
            translationEs: 'Ojalá hubiéramos reservado antes.',
            tipEs: 'If only suena más enfático que I wish.'
          },
          {
            id: 'l5-2-e6',
            type: 'translate_type',
            promptEs: 'Ojalá supiera hablar alemán.',
            acceptedAnswers: ['I wish I could speak German', 'I wish I knew how to speak German', 'If only I could speak German'],
            idealAnswerEn: 'I wish I could speak German',
            hintEs: 'Wish + could / knew.',
            explanationEs: 'Para habilidades presentes se usa "wish I could".'
          }
        ]
      },
      {
        id: 'l5-3',
        unitId: 'u5-b2-hypo',
        number: 3,
        title: 'Deducciones del pasado',
        subtitle: 'must have, can’t have, should have',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l5-3-e1',
            type: 'select_card',
            promptEn: 'He looks exhausted; he ___ worked all night.',
            cueEs: 'seguro que trabajó',
            options: ['must have', 'should have', "can't have", 'would have'],
            answer: 'must have',
            explanationEs: 'Must have + participio = deducción casi segura en positivo.'
          },
          {
            id: 'l5-3-e2',
            type: 'word_bank',
            promptEs: 'No pueden haberse ido todavía.',
            answerEn: 'They cannot have left yet',
            tiles: ['They', 'cannot', 'have', 'left', 'yet', 'must', 'already', 'leave'],
            explanationEs: "Can't have / cannot have + participio = imposible que ocurriera."
          },
          {
            id: 'l5-3-e3',
            type: 'match_pairs',
            promptEs: 'Modales pasados B2',
            pairs: [
              { en: 'must have gone', es: 'seguro que se fue' },
              { en: "can't have gone", es: 'imposible que se fuera' },
              { en: 'might have gone', es: 'quizá se fue' },
              { en: 'should have gone', es: 'debería haber ido' }
            ],
            explanationEs: 'Una de las estructuras más preguntadas en B2 First.'
          },
          {
            id: 'l5-3-e4',
            type: 'listen',
            audioTextEn: 'You should have told me about the delay',
            translationEs: 'Deberías haberme avisado del retraso.',
            tiles: ['You', 'should', 'have', 'told', 'me', 'about', 'the', 'delay', 'must', 'said'],
            explanationEs: 'Should have expresa reproche suave o arrepentimiento.'
          },
          {
            id: 'l5-3-e5',
            type: 'speak',
            sentenceEn: 'She might have forgotten the meeting.',
            translationEs: 'Puede que se haya olvidado de la reunión.',
            tipEs: 'En "might have" la gh es muda y have se reduce a /əv/.'
          },
          {
            id: 'l5-3-e6',
            type: 'translate_type',
            promptEs: 'Debería haber traído un paraguas.',
            acceptedAnswers: ['I should have brought an umbrella', "I should've brought an umbrella"],
            idealAnswerEn: 'I should have brought an umbrella',
            hintEs: 'Should have + participio de bring.',
            explanationEs: 'Bring → brought (O-U-G-H-T).'
          }
        ]
      },
      {
        id: 'l5-4',
        unitId: 'u5-b2-hypo',
        number: 4,
        title: 'Repaso de hipótesis',
        subtitle: 'Condicionales + modales pasados',
        level: 'B2',
        xpReward: 30,
        exercises: [
          {
            id: 'l5-4-e1',
            type: 'word_bank',
            promptEs: 'Ojalá no hubiera enviado ese correo.',
            answerEn: 'I wish I had not sent that email',
            tiles: ['I', 'wish', 'I', 'had', 'not', 'sent', 'that', 'email', 'have', 'send'],
            explanationEs: 'Wish + had not + participio para lamentar una acción ya hecha.'
          },
          {
            id: 'l5-4-e2',
            type: 'select_card',
            promptEn: 'The lights are off; they ___ already gone to bed.',
            cueEs: 'seguro que ya',
            options: ['must have', 'should have', "needn't have", "can't have"],
            answer: 'must have',
            explanationEs: 'La pista lógica (luces apagadas) lleva a "must have".'
          },
          {
            id: 'l5-4-e3',
            type: 'listen',
            audioTextEn: 'If I had listened I would be fine now',
            translationEs: 'Si hubiera escuchado estaría bien ahora.',
            tiles: ['If', 'I', 'had', 'listened', 'I', 'would', 'be', 'fine', 'now', 'have', 'been'],
            explanationEs: 'Condicional mixto: pasado → presente.'
          },
          {
            id: 'l5-4-e4',
            type: 'match_pairs',
            promptEs: 'Empareja formas rápidas',
            pairs: [
              { en: "should've", es: 'should have' },
              { en: "would've", es: 'would have' },
              { en: "couldn't've", es: 'could not have' },
              { en: "might've", es: 'might have' }
            ],
            explanationEs: 'Así es como se oyen en series y conversaciones reales.'
          },
          {
            id: 'l5-4-e5',
            type: 'speak',
            sentenceEn: 'It is high time we took a break.',
            translationEs: 'Ya va siendo hora de que hagamos un descanso.',
            tipEs: 'Fíjate en el pasado "took" con sentido de presente.'
          },
          {
            id: 'l5-4-e6',
            type: 'translate_type',
            promptEs: 'No pudo haber sido un accidente.',
            acceptedAnswers: ["It can't have been an accident", 'It cannot have been an accident', "It couldn't have been an accident"],
            idealAnswerEn: "It can't have been an accident",
            hintEs: "Can't have been…",
            explanationEs: "Can't have been = deducción negativa sobre el pasado."
          }
        ]
      }
    ]
  },

  // ==================== UNIDAD 6 (B2) ====================
  {
    id: 'u6-b2-lexis',
    section: 'B2',
    number: 6,
    title: 'Phrasal verbs y colocaciones B2',
    subtitle: 'Triples phrasals, make/do/take/pay y pares difíciles',
    description: 'Suena natural sustituyendo verbos básicos por combinaciones precisas.',
    accentTone: 'accent',
    lessons: [
      {
        id: 'l6-1',
        unitId: 'u6-b2-lexis',
        number: 1,
        title: 'Phrasal verbs de 3 partes',
        subtitle: 'put up with, come up with, catch up with',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l6-1-e1',
            type: 'match_pairs',
            promptEs: 'Empareja triples phrasal verbs',
            pairs: [
              { en: 'put up with', es: 'aguantar / tolerar' },
              { en: 'come up with', es: 'idear / proponer' },
              { en: 'catch up with', es: 'ponerse al día' },
              { en: 'get rid of', es: 'deshacerse de' }
            ],
            explanationEs: 'Los phrasal verbs de tres palabras no se separan nunca.'
          },
          {
            id: 'l6-1-e2',
            type: 'select_card',
            promptEn: 'I cannot ___ this noise anymore.',
            cueEs: 'soportar',
            options: ['put up with', 'come up with', 'keep up with', 'run out of'],
            answer: 'put up with',
            explanationEs: 'Put up with = tolerar algo molesto.'
          },
          {
            id: 'l6-1-e3',
            type: 'word_bank',
            promptEs: 'A ella se le ocurrió una gran idea.',
            answerEn: 'She came up with a great idea',
            tiles: ['She', 'came', 'up', 'with', 'a', 'great', 'idea', 'put', 'got', 'of'],
            explanationEs: 'Come up with → came up with en pasado.'
          },
          {
            id: 'l6-1-e4',
            type: 'listen',
            audioTextEn: 'Doctors have ruled out any serious injury',
            translationEs: 'Los médicos han descartado cualquier lesión grave.',
            tiles: ['Doctors', 'have', 'ruled', 'out', 'any', 'serious', 'injury', 'found', 'carried'],
            explanationEs: 'Rule out = descartar una posibilidad.'
          },
          {
            id: 'l6-1-e5',
            type: 'speak',
            sentenceEn: 'All that effort finally paid off.',
            translationEs: 'Todo ese esfuerzo al final dio sus frutos.',
            tipEs: 'Pay off = dar resultado tras esforzarse.'
          },
          {
            id: 'l6-1-e6',
            type: 'translate_type',
            promptEs: 'Necesitamos llevar a cabo una encuesta.',
            acceptedAnswers: ['We need to carry out a survey'],
            idealAnswerEn: 'We need to carry out a survey',
            hintEs: 'Usa carry out.',
            explanationEs: 'Carry out = realizar un estudio, prueba o plan.'
          }
        ]
      },
      {
        id: 'l6-2',
        unitId: 'u6-b2-lexis',
        number: 2,
        title: 'Colocaciones de oro',
        subtitle: 'make, do, take, pay y keep',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l6-2-e1',
            type: 'match_pairs',
            promptEs: 'Combina cada sustantivo con su verbo natural',
            pairs: [
              { en: 'make ___', es: 'progress' },
              { en: 'do ___', es: 'research' },
              { en: 'take ___', es: 'advantage' },
              { en: 'pay ___', es: 'attention' }
            ],
            explanationEs: 'Estas colocaciones se evalúan directamente en B2.'
          },
          {
            id: 'l6-2-e2',
            type: 'select_card',
            promptEn: 'I want to ___ a complaint about the cold food.',
            cueEs: 'poner una queja',
            options: ['make', 'do', 'put', 'take'],
            answer: 'make',
            explanationEs: 'Siempre se dice "make a complaint".'
          },
          {
            id: 'l6-2-e3',
            type: 'word_bank',
            promptEs: 'Intenta mantener la calma durante la entrevista.',
            answerEn: 'Try to keep calm during the interview',
            tiles: ['Try', 'to', 'keep', 'calm', 'during', 'the', 'interview', 'stay', 'do', 'make'],
            explanationEs: 'Keep calm / stay calm: nunca "do calm".'
          },
          {
            id: 'l6-2-e4',
            type: 'listen',
            audioTextEn: 'Please bear that in mind tomorrow',
            translationEs: 'Por favor tenlo en cuenta mañana.',
            tiles: ['Please', 'bear', 'that', 'in', 'mind', 'tomorrow', 'take', 'on'],
            explanationEs: 'Bear in mind = tener en cuenta (también keep in mind).'
          },
          {
            id: 'l6-2-e5',
            type: 'speak',
            sentenceEn: 'He always keeps his promises.',
            translationEs: 'Él siempre cumple sus promesas.',
            tipEs: 'Cumplir = keep a promise; romper = break a promise.'
          },
          {
            id: 'l6-2-e6',
            type: 'translate_type',
            promptEs: 'Hemos hecho un gran progreso este año.',
            acceptedAnswers: ['We have made great progress this year', "We've made great progress this year", 'We have made huge progress this year', "We've made huge progress this year"],
            idealAnswerEn: "We've made great progress this year",
            hintEs: 'Progress es incontable y va con make.',
            explanationEs: 'Nunca se dice "a progress" ni "do progress".'
          }
        ]
      },
      {
        id: 'l6-3',
        unitId: 'u6-b2-lexis',
        number: 3,
        title: 'Pares trampa B2',
        subtitle: 'raise/rise, affect/effect, economic/economical',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l6-3-e1',
            type: 'select_card',
            promptEn: 'The council plans to ___ parking prices.',
            cueEs: 'subir (+ objeto directo)',
            options: ['raise', 'rise', 'arise', 'rose'],
            answer: 'raise',
            explanationEs: 'Raise lleva objeto directo (prices); rise no.'
          },
          {
            id: 'l6-3-e2',
            type: 'match_pairs',
            promptEs: 'Empareja cada término B2',
            pairs: [
              { en: 'affect', es: 'verbo (afectar)' },
              { en: 'effect', es: 'sustantivo (efecto)' },
              { en: 'economical', es: 'que ahorra / eficiente' },
              { en: 'historic', es: 'memorable / decisivo' }
            ],
            explanationEs: 'Matices clave para no perder puntos en B2.'
          },
          {
            id: 'l6-3-e3',
            type: 'word_bank',
            promptEs: 'La tormenta tuvo un gran efecto en los vuelos.',
            answerEn: 'The storm had a huge effect on flights',
            tiles: ['The', 'storm', 'had', 'a', 'huge', 'effect', 'on', 'flights', 'affect', 'in'],
            explanationEs: 'Have an effect ON (sustantivo effect + preposición on).'
          },
          {
            id: 'l6-3-e4',
            type: 'listen',
            audioTextEn: 'Several issues have arisen since Monday',
            translationEs: 'Han surgido varios problemas desde el lunes.',
            tiles: ['Several', 'issues', 'have', 'arisen', 'since', 'Monday', 'raised', 'risen'],
            explanationEs: 'Arise → arose → arisen (surgir problemas).'
          },
          {
            id: 'l6-3-e5',
            type: 'speak',
            sentenceEn: 'Oil prices continue to rise steadily.',
            translationEs: 'Los precios del petróleo siguen subiendo de forma constante.',
            tipEs: 'Rise /raɪz/ es intransitivo (no lleva objeto detrás).'
          },
          {
            id: 'l6-3-e6',
            type: 'translate_type',
            promptEs: 'El estrés puede afectar tu sueño.',
            acceptedAnswers: ['Stress can affect your sleep', 'Stress may affect your sleep'],
            idealAnswerEn: 'Stress can affect your sleep',
            hintEs: 'El verbo es con A (affect).',
            explanationEs: 'Affect = verbo; effect = sustantivo.'
          }
        ]
      },
      {
        id: 'l6-4',
        unitId: 'u6-b2-lexis',
        number: 4,
        title: 'Repaso léxico B2',
        subtitle: 'Sustituye verbos simples por B2',
        level: 'B2',
        xpReward: 30,
        exercises: [
          {
            id: 'l6-4-e1',
            type: 'select_card',
            promptEn: 'Police are ___ the cause of the fire.',
            cueEs: 'investigar',
            options: ['looking into', 'looking after', 'looking up', 'looking over'],
            answer: 'looking into',
            explanationEs: 'Look into = investigar.'
          },
          {
            id: 'l6-4-e2',
            type: 'match_pairs',
            promptEs: 'De B1 simple a B2 natural',
            pairs: [
              { en: 'tolerate', es: 'put up with' },
              { en: 'postpone', es: 'put off' },
              { en: 'investigate', es: 'look into' },
              { en: 'omit', es: 'leave out' }
            ],
            explanationEs: 'En inglés hablado se prefieren los phrasal verbs.'
          },
          {
            id: 'l6-4-e3',
            type: 'word_bank',
            promptEs: 'El acuerdo se vino abajo en el último minuto.',
            answerEn: 'The deal fell through at the last minute',
            tiles: ['The', 'deal', 'fell', 'through', 'at', 'the', 'last', 'minute', 'went', 'over'],
            explanationEs: 'Fall through = frustrarse o caerse un acuerdo.'
          },
          {
            id: 'l6-4-e4',
            type: 'listen',
            audioTextEn: 'She pointed out two missing slides',
            translationEs: 'Señaló que faltaban dos diapositivas.',
            tiles: ['She', 'pointed', 'out', 'two', 'missing', 'slides', 'worked', 'turned'],
            explanationEs: 'Point out = señalar un detalle concreto.'
          },
          {
            id: 'l6-4-e5',
            type: 'speak',
            sentenceEn: 'Let us wrap up the meeting now.',
            translationEs: 'Vamos a cerrar la reunión ya.',
            tipEs: 'Wrap up = terminar o rematar algo (con W muda).'
          },
          {
            id: 'l6-4-e6',
            type: 'translate_type',
            promptEs: 'Ella respalda siempre a su equipo.',
            acceptedAnswers: ['She always backs up her team', 'She always supports her team'],
            idealAnswerEn: 'She always backs up her team',
            hintEs: 'Usa back up.',
            explanationEs: 'Back someone up = apoyar/respaldar a alguien.'
          }
        ]
      }
    ]
  },

  // ==================== UNIDAD 7 (B2) ====================
  {
    id: 'u7-b2-struct',
    section: 'B2',
    number: 7,
    title: 'Estructuras avanzadas',
    subtitle: 'Causativo, verbos de reporte y -ing/to con cambio',
    description: 'Domina las construcciones típicas de B2 First en trabajo y noticias.',
    accentTone: 'brass',
    lessons: [
      {
        id: 'l7-1',
        unitId: 'u7-b2-struct',
        number: 1,
        title: 'Causativo y pasiva B2',
        subtitle: 'have something done, is believed to',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l7-1-e1',
            type: 'select_card',
            promptEn: 'We are having our kitchen ___ next week.',
            cueEs: 'causativo (nos la reforman)',
            options: ['renovated', 'renovate', 'renovating', 'to renovate'],
            answer: 'renovated',
            explanationEs: 'Causativo: have/get + objeto + participio pasado.'
          },
          {
            id: 'l7-1-e2',
            type: 'word_bank',
            promptEs: 'Me corté el pelo ayer (en la peluquería).',
            answerEn: 'I had my hair cut yesterday',
            tiles: ['I', 'had', 'my', 'hair', 'cut', 'yesterday', 'cutting', 'have', 'trimmed'],
            explanationEs: 'Si te lo hace otro profesional: have my hair cut.'
          },
          {
            id: 'l7-1-e3',
            type: 'listen',
            audioTextEn: 'He is believed to have left early',
            translationEs: 'Se cree que salió temprano.',
            tiles: ['He', 'is', 'believed', 'to', 'have', 'left', 'early', 'leave', 'has'],
            explanationEs: 'Pasiva impersonal de pasado: be believed + to have + participio.'
          },
          {
            id: 'l7-1-e4',
            type: 'match_pairs',
            promptEs: 'Une cada causativo con su sentido',
            pairs: [
              { en: 'have my car fixed', es: 'llevarlo al taller' },
              { en: 'get my phone repaired', es: 'mandarlo reparar' },
              { en: 'had my wallet stolen', es: 'sufrí un robo' },
              { en: 'is thought to be', es: 'se piensa que es' }
            ],
            explanationEs: 'Have + objeto + participio sirve también para desgracias.'
          },
          {
            id: 'l7-1-e5',
            type: 'speak',
            sentenceEn: 'I need to get my eyes tested.',
            translationEs: 'Necesito ir a revisarme la vista.',
            tipEs: 'Get suena algo más informal que have.'
          },
          {
            id: 'l7-1-e6',
            type: 'translate_type',
            promptEs: 'Me están arreglando la caldera hoy.',
            acceptedAnswers: ['I am having my boiler fixed today', "I'm having my boiler fixed today", 'I am getting my boiler fixed today', "I'm getting my boiler fixed today", "I'm having the boiler repaired today"],
            idealAnswerEn: "I'm having my boiler fixed today",
            hintEs: "I'm having my boiler...",
            explanationEs: 'Have/get + objeto + participio (fixed/repaired).'
          }
        ]
      },
      {
        id: 'l7-2',
        unitId: 'u7-b2-struct',
        number: 2,
        title: 'Verbos de reporte',
        subtitle: 'deny, admit, insist on, accuse of',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l7-2-e1',
            type: 'select_card',
            promptEn: 'He denied ___ anything about the leak.',
            cueEs: 'negar haber sabido',
            options: ['knowing', 'to know', 'know', 'knew'],
            answer: 'knowing',
            explanationEs: 'Deny, admit, regret y suggest van seguidos de -ING.'
          },
          {
            id: 'l7-2-e2',
            type: 'match_pairs',
            promptEs: 'Verbos de reporte y su estructura',
            pairs: [
              { en: 'accuse someone', es: 'of + -ING' },
              { en: 'insist', es: 'on + -ING' },
              { en: 'refuse', es: 'to + inf' },
              { en: 'succeed', es: 'in + -ING' }
            ],
            explanationEs: 'Aprende verbo y preposición juntos como bloque.'
          },
          {
            id: 'l7-2-e3',
            type: 'word_bank',
            promptEs: 'Ella insistió en pagar la cuenta.',
            answerEn: 'She insisted on paying the bill',
            tiles: ['She', 'insisted', 'on', 'paying', 'the', 'bill', 'in', 'to', 'pay'],
            explanationEs: 'Insist ON + -ING (nunca "insist to pay").'
          },
          {
            id: 'l7-2-e4',
            type: 'listen',
            audioTextEn: 'He was accused of breaking the rule',
            translationEs: 'Fue acusado de romper la norma.',
            tiles: ['He', 'was', 'accused', 'of', 'breaking', 'the', 'rule', 'for', 'to', 'break'],
            explanationEs: 'Accuse OF + -ING.'
          },
          {
            id: 'l7-2-e5',
            type: 'speak',
            sentenceEn: 'She refused to sign the contract.',
            translationEs: 'Se negó a firmar el contrato.',
            tipEs: 'Refuse pide siempre TO + infinitivo.'
          },
          {
            id: 'l7-2-e6',
            type: 'translate_type',
            promptEs: 'Me estoy acostumbrando a conducir por la izquierda.',
            acceptedAnswers: ['I am getting used to driving on the left', "I'm getting used to driving on the left"],
            idealAnswerEn: "I'm getting used to driving on the left",
            hintEs: 'get used to + -ING.',
            explanationEs: 'En get/be used to el "to" exige gerundio (-ING).'
          }
        ]
      },
      {
        id: 'l7-3',
        unitId: 'u7-b2-struct',
        number: 3,
        title: 'Cambios con -ING / TO',
        subtitle: 'stop, remember y regret',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l7-3-e1',
            type: 'select_card',
            promptEn: 'She stopped ___ coffee because of insomnia.',
            cueEs: 'dejar el hábito',
            options: ['drinking', 'to drink', 'drink', 'drunk'],
            answer: 'drinking',
            explanationEs: 'Stop + -ING = dejar una actividad. Stop + TO = parar para hacer otra cosa.'
          },
          {
            id: 'l7-3-e2',
            type: 'word_bank',
            promptEs: 'Lamento informarle que su solicitud fue rechazada.',
            answerEn: 'I regret to inform you that your application failed',
            tiles: ['I', 'regret', 'to', 'inform', 'you', 'that', 'your', 'application', 'failed', 'informing', 'of'],
            explanationEs: 'Regret + TO = lamentar dar una mala noticia ahora.'
          },
          {
            id: 'l7-3-e3',
            type: 'match_pairs',
            promptEs: 'Diferencia clave B2',
            pairs: [
              { en: 'stop smoking', es: 'dejar de fumar' },
              { en: 'stop to rest', es: 'parar para descansar' },
              { en: 'regret saying it', es: 'arrepentirse de haberlo dicho' },
              { en: 'regret to say', es: 'lamentar decir ahora' }
            ],
            explanationEs: 'Trampa clásica de Use of English.'
          },
          {
            id: 'l7-3-e4',
            type: 'listen',
            audioTextEn: 'We stopped to buy some petrol',
            translationEs: 'Paramos para comprar gasolina.',
            tiles: ['We', 'stopped', 'to', 'buy', 'some', 'petrol', 'buying', 'gas'],
            explanationEs: 'Stop + TO indica finalidad (petrol = gasolina en UK).'
          },
          {
            id: 'l7-3-e5',
            type: 'speak',
            sentenceEn: 'I regret signing that expensive contract.',
            translationEs: 'Me arrepiento de haber firmado ese contrato caro.',
            tipEs: 'Regret + -ING mira hacia un error pasado.'
          },
          {
            id: 'l7-3-e6',
            type: 'translate_type',
            promptEs: 'Cuanto más practicas, mejor hablas.',
            acceptedAnswers: ['The more you practise the better you speak', 'The more you practice the better you speak'],
            idealAnswerEn: 'The more you practise, the better you speak',
            hintEs: 'The more…, the better…',
            explanationEs: 'Doble comparativo paralelo: the + comp, the + comp.'
          }
        ]
      },
      {
        id: 'l7-4',
        unitId: 'u7-b2-struct',
        number: 4,
        title: 'Futuro perfecto y trabajo',
        subtitle: 'will have done + vocabulario laboral B2',
        level: 'B2',
        xpReward: 30,
        exercises: [
          {
            id: 'l7-4-e1',
            type: 'select_card',
            promptEn: 'By next Friday, we ___ the project.',
            cueEs: 'lo habremos acabado',
            options: ['will have finished', 'will finish', 'are finishing', 'finish'],
            answer: 'will have finished',
            explanationEs: 'Con "by + momento futuro" se usa Future Perfect.'
          },
          {
            id: 'l7-4-e2',
            type: 'word_bank',
            promptEs: 'El plazo de entrega es demasiado ajustado.',
            answerEn: 'The deadline is much too tight',
            tiles: ['The', 'deadline', 'is', 'much', 'too', 'tight', 'very', 'shift', 'wide'],
            explanationEs: 'A tight deadline = un plazo muy ajustado.'
          },
          {
            id: 'l7-4-e3',
            type: 'match_pairs',
            promptEs: 'Inglés de oficina y prensa',
            pairs: [
              { en: 'deadline', es: 'fecha límite' },
              { en: 'redundancy', es: 'despido por recorte' },
              { en: 'verdict', es: 'veredicto' },
              { en: 'witness', es: 'testigo' }
            ],
            explanationEs: 'Léxico de alto valor en lectura y escucha B2.'
          },
          {
            id: 'l7-4-e4',
            type: 'listen',
            audioTextEn: 'Several staff were laid off last month',
            translationEs: 'Despidieron a parte del personal el mes pasado.',
            tiles: ['Several', 'staff', 'were', 'laid', 'off', 'last', 'month', 'put', 'was'],
            explanationEs: 'Staff suele concordar en plural en inglés británico.'
          },
          {
            id: 'l7-4-e5',
            type: 'speak',
            sentenceEn: 'By June, I will have lived here five years.',
            translationEs: 'En junio habré vivido aquí cinco años.',
            tipEs: 'Marca bien la estructura "will have lived".'
          },
          {
            id: 'l7-4-e6',
            type: 'translate_type',
            promptEs: 'Esta ruta es ligeramente más lenta.',
            acceptedAnswers: ['This route is slightly slower', 'This route is a bit slower'],
            idealAnswerEn: 'This route is slightly slower',
            hintEs: 'Usa slightly (nunca very).',
            explanationEs: 'Slightly / far / much modifican comparativos.'
          }
        ]
      }
    ]
  },

  // ==================== UNIDAD 8 (B2+) ====================
  {
    id: 'u8-b2-mastery',
    section: 'B2',
    number: 8,
    title: 'Maestría B2 e inversión',
    subtitle: 'Inversión, conectores formales y reto final',
    description: 'Cierra el camino B2 dominando énfasis, conectores cultos y expresión real.',
    accentTone: 'crimson',
    lessons: [
      {
        id: 'l8-1',
        unitId: 'u8-b2-mastery',
        number: 1,
        title: 'Inversión enfática',
        subtitle: 'Not only did…, Rarely have…, Had I known',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l8-1-e1',
            type: 'select_card',
            promptEn: 'Not only ___ late, but he also forgot the file.',
            cueEs: 'inversión tras Not only',
            options: ['did he arrive', 'he arrived', 'arrived he', 'he did arrive'],
            answer: 'did he arrive',
            explanationEs: 'Not only al inicio obliga a invertir auxiliar + sujeto.'
          },
          {
            id: 'l8-1-e2',
            type: 'word_bank',
            promptEs: 'Rara vez he oído una explicación tan clara.',
            answerEn: 'Rarely have I heard such a clear explanation',
            tiles: ['Rarely', 'have', 'I', 'heard', 'such', 'a', 'clear', 'explanation', 'I', 'so'],
            explanationEs: 'Rarely / Never al principio → auxiliar antes del sujeto.'
          },
          {
            id: 'l8-1-e3',
            type: 'listen',
            audioTextEn: 'Had I known I would have stayed home',
            translationEs: 'De haberlo sabido me habría quedado en casa.',
            tiles: ['Had', 'I', 'known', 'I', 'would', 'have', 'stayed', 'home', 'If', 'knew'],
            explanationEs: 'Had I known es la forma elegante de "If I had known".'
          },
          {
            id: 'l8-1-e4',
            type: 'match_pairs',
            promptEs: 'Disparadores de inversión',
            pairs: [
              { en: 'Never have I…', es: 'nunca he…' },
              { en: 'Little did they know…', es: 'poco sabían…' },
              { en: 'Had I known…', es: 'si hubiera sabido…' },
              { en: 'Seldom does she…', es: 'rara vez ella…' }
            ],
            explanationEs: 'Aportan un salto enorme en Writing B2–C1.'
          },
          {
            id: 'l8-1-e5',
            type: 'speak',
            sentenceEn: 'Rarely have I seen a better view.',
            translationEs: 'Rara vez he visto una vista mejor.',
            tipEs: 'Entona con énfasis en "Rarely".'
          },
          {
            id: 'l8-1-e6',
            type: 'translate_type',
            promptEs: 'Nunca me había sentido tan orgulloso.',
            acceptedAnswers: ['Never have I felt so proud', 'I have never felt so proud', "I've never felt so proud"],
            idealAnswerEn: 'Never have I felt so proud',
            hintEs: 'Prueba con Never have I…',
            explanationEs: 'La inversión con Never suena muy potente y formal.'
          }
        ]
      },
      {
        id: 'l8-2',
        unitId: 'u8-b2-mastery',
        number: 2,
        title: 'Conectores B2+',
        subtitle: 'hence, whereas, moreover, apart from',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l8-2-e1',
            type: 'match_pairs',
            promptEs: 'Conectores avanzados',
            pairs: [
              { en: 'hence', es: 'de ahí / por tanto' },
              { en: 'whereas', es: 'mientras que' },
              { en: 'moreover', es: 'además' },
              { en: 'apart from', es: 'aparte de / salvo' }
            ],
            explanationEs: 'Alternativas limpias a "so", "but" y "also".'
          },
          {
            id: 'l8-2-e2',
            type: 'select_card',
            promptEn: 'She talks ___ she owned the whole place.',
            cueEs: 'como si',
            options: ['as if', 'even if', 'unless', 'whereas'],
            answer: 'as if',
            explanationEs: 'As if / as though + pasado irreal.'
          },
          {
            id: 'l8-2-e3',
            type: 'word_bank',
            promptEs: 'Aparte de la lluvia, fue un fin de semana brillante.',
            answerEn: 'Apart from the rain it was a brilliant weekend',
            tiles: ['Apart', 'from', 'the', 'rain', 'it', 'was', 'a', 'brilliant', 'weekend', 'Except', 'of'],
            explanationEs: 'Apart from = salvo / aparte de (muy común al inicio).'
          },
          {
            id: 'l8-2-e4',
            type: 'listen',
            audioTextEn: 'It rained nonstop hence the cancellation',
            translationEs: 'Llovió sin parar; de ahí la cancelación.',
            tiles: ['It', 'rained', 'nonstop', 'hence', 'the', 'cancellation', 'however', 'since'],
            explanationEs: 'Hence suele ir seguido directamente de un sustantivo.'
          },
          {
            id: 'l8-2-e5',
            type: 'speak',
            sentenceEn: 'He prefers cities, whereas I love the coast.',
            translationEs: 'Él prefiere las ciudades, mientras que yo amo la costa.',
            tipEs: 'Whereas marca contraste limpio entre dos ideas.'
          },
          {
            id: 'l8-2-e6',
            type: 'translate_type',
            promptEs: 'A pesar de estar cansado, siguió trabajando.',
            acceptedAnswers: ['Despite being tired he carried on working', 'Despite being tired he kept working', 'In spite of being tired he carried on working'],
            idealAnswerEn: 'Despite being tired, he carried on working',
            hintEs: 'Despite + being…',
            explanationEs: 'Carry on / keep + -ING = continuar.'
          }
        ]
      },
      {
        id: 'l8-3',
        unitId: 'u8-b2-mastery',
        number: 3,
        title: 'Inglés natural UK',
        subtitle: 'Expresiones y matices reales',
        level: 'B2',
        xpReward: 25,
        exercises: [
          {
            id: 'l8-3-e1',
            type: 'match_pairs',
            promptEs: 'Expresiones reales de Reino Unido',
            pairs: [
              { en: 'on the verge of', es: 'a punto de' },
              { en: 'have a knack for', es: 'tener maña para' },
              { en: 'vouch for someone', es: 'responder por alguien' },
              { en: 'it is my treat', es: 'invito yo' }
            ],
            explanationEs: 'Frases breves que te hacen sonar mucho más natural.'
          },
          {
            id: 'l8-3-e2',
            type: 'select_card',
            promptEn: 'There is ample time to grab a coffee.',
            cueEs: '¿Qué significa ample?',
            options: ['más que suficiente', 'muy poco', 'ninguno', 'urgente'],
            answer: 'más que suficiente',
            explanationEs: 'Ample = amplio, de sobra.'
          },
          {
            id: 'l8-3-e3',
            type: 'word_bank',
            promptEs: 'Ella tiene mucha maña para arreglar cosas.',
            answerEn: 'She has a knack for fixing things',
            tiles: ['She', 'has', 'a', 'knack', 'for', 'fixing', 'things', 'to', 'fix', 'make'],
            explanationEs: 'Knack lleva K muda y va con "for + -ING".'
          },
          {
            id: 'l8-3-e4',
            type: 'listen',
            audioTextEn: 'She was on the verge of quitting',
            translationEs: 'Estuvo a punto de dimitir.',
            tiles: ['She', 'was', 'on', 'the', 'verge', 'of', 'quitting', 'quit', 'to', 'edge'],
            explanationEs: 'On the verge of + -ING.'
          },
          {
            id: 'l8-3-e5',
            type: 'speak',
            sentenceEn: 'Speaking two languages is a real asset.',
            translationEs: 'Hablar dos idiomas es una gran ventaja.',
            tipEs: 'Asset /ˈæset/ con acento al principio.'
          },
          {
            id: 'l8-3-e6',
            type: 'translate_type',
            promptEs: 'Gracias por tu rápida respuesta.',
            acceptedAnswers: ['Thanks for your swift reply', 'Thank you for your swift reply', 'Thanks for your quick reply', 'Thank you for your prompt reply'],
            idealAnswerEn: 'Thanks for your swift reply',
            hintEs: 'Swift / prompt / quick.',
            explanationEs: 'Swift reply es muy habitual en correos B2.'
          }
        ]
      },
      {
        id: 'l8-4',
        unitId: 'u8-b2-mastery',
        number: 4,
        title: 'Reto final B2',
        subtitle: 'Graduación completa B1 → B2',
        level: 'B2',
        xpReward: 40,
        exercises: [
          {
            id: 'l8-4-e1',
            type: 'word_bank',
            promptEs: 'De haber sabido de la huelga, habría teletrabajado.',
            answerEn: 'Had I known about the strike I would have worked from home',
            tiles: ['Had', 'I', 'known', 'about', 'the', 'strike', 'I', 'would', 'have', 'worked', 'from', 'home', 'If', 'work'],
            explanationEs: 'Inversión de 3.er condicional: nivel B2 sólido.'
          },
          {
            id: 'l8-4-e2',
            type: 'select_card',
            promptEn: 'I can definitely ___ for his work ethic.',
            cueEs: 'responder / avalar',
            options: ['vouch', 'dread', 'evade', 'cling'],
            answer: 'vouch',
            explanationEs: 'Vouch for someone = dar fe de su fiabilidad.'
          },
          {
            id: 'l8-4-e3',
            type: 'match_pairs',
            promptEs: 'Repaso final de precisión',
            pairs: [
              { en: 'definitely', es: 'sin duda (con I)' },
              { en: 'accommodation', es: 'alojamiento (CC y MM)' },
              { en: 'necessary', es: 'necesario (C y SS)' },
              { en: 'environment', es: 'medio ambiente (con N)' }
            ],
            explanationEs: 'Ortografía impecable de las 4 trampas más famosas de B2.'
          },
          {
            id: 'l8-4-e4',
            type: 'listen',
            audioTextEn: 'We turned down the offer in spite of the money',
            translationEs: 'Rechazamos la oferta a pesar del dinero.',
            tiles: ['We', 'turned', 'down', 'the', 'offer', 'in', 'spite', 'of', 'the', 'money', 'up', 'despite'],
            explanationEs: 'Combina phrasal verb B1–B2 + conector B2.'
          },
          {
            id: 'l8-4-e5',
            type: 'speak',
            sentenceEn: 'I can communicate clearly in English every day.',
            translationEs: 'Puedo comunicarme con claridad en inglés cada día.',
            tipEs: 'Habla con ritmo tranquilo y vocales claras.'
          },
          {
            id: 'l8-4-e6',
            type: 'translate_type',
            promptEs: 'Ya va siendo hora de celebrar este logro.',
            acceptedAnswers: ["It's high time we celebrated this achievement", 'It is high time we celebrated this achievement', "It's time we celebrated this achievement"],
            idealAnswerEn: "It's high time we celebrated this achievement",
            hintEs: "It's high time we + pasado.",
            explanationEs: '¡Nivel B2 completado!'
          }
        ]
      }
    ]
  }
];
