export type WritingQuestionCategory = 'today' | 'childhood' | 'routines' | 'opinions';

export type SpellingCategory = 'silent_ght' | 'double_letters' | 'vowels_ie' | 'daily_b1_b2';

export interface WritingQuestion {
  id: string;
  category: WritingQuestionCategory;
  level: 'B1' | 'B2';
  questionEn: string;
  questionEs: string;
  ideasEs: string[];
  usefulWords: string[];
  modelAnswerEn: string;
}

export interface SpellingTrapItem {
  id: string;
  word: string;
  es: string;
  pron: string;
  sentenceEn: string;
  wrongVariants: [string, string, string];
  ruleEs: string;
  category: SpellingCategory;
  level: 'B1' | 'B2';
}

export const WRITING_QUESTION_CATEGORIES: { id: WritingQuestionCategory; label: string }[] = [
  { id: 'today', label: 'Tu día hoy' },
  { id: 'childhood', label: 'De pequeño' },
  { id: 'routines', label: 'Rutinas y planes' },
  { id: 'opinions', label: 'Opinión B1–B2' }
];

export const SPELLING_CATEGORIES: { id: SpellingCategory; label: string }[] = [
  { id: 'silent_ght', label: '-ght y mudas' },
  { id: 'double_letters', label: 'Letras dobles' },
  { id: 'vowels_ie', label: 'Vocales e ie/ei' },
  { id: 'daily_b1_b2', label: 'Cotidianas B1–B2' }
];

// ============================================================================
// 1. PREGUNTAS PERSONALES DE WRITING (32: 8 por categoría, B1 y B2)
// ============================================================================
export const WRITING_QUESTIONS: WritingQuestion[] = [
  // ---- Tu día hoy (8) ----
  {
    id: 'wq-today-1',
    category: 'today',
    level: 'B1',
    questionEn: 'What have you done today so far, and what are you going to do tonight?',
    questionEs: '¿Qué has hecho hoy hasta ahora y qué vas a hacer esta noche?',
    ideasEs: ['A qué hora te levantaste', 'Trabajo, estudios o recados', 'Qué cenarás o verás esta noche'],
    usefulWords: ['this morning', 'tonight', 'finally', 'because', 'afterwards'],
    modelAnswerEn: 'This morning I woke up early, had a quick coffee and answered a few important emails. After lunch I went for a brisk walk because I needed some fresh air. Tonight I am going to cook pasta and watch an episode of my favourite series before going to bed.'
  },
  {
    id: 'wq-today-2',
    category: 'today',
    level: 'B1',
    questionEn: 'What was the best part of your day, and was there anything annoying?',
    questionEs: '¿Cuál ha sido la mejor parte de tu día y qué te ha resultado molesto?',
    ideasEs: ['Un buen momento o noticia', 'Algo pequeño que te dio rabia', 'Cómo terminó la tarde'],
    usefulWords: ['actually', 'definitely', 'weather', 'queue', 'really'],
    modelAnswerEn: 'The best part of my day was having a nice lunch with a friend I had not seen in weeks. The only annoying thing was the weather and the long queue at the supermarket on my way home. Still, it was definitely a good day overall.'
  },
  {
    id: 'wq-today-3',
    category: 'today',
    level: 'B1',
    questionEn: 'What did you do last weekend? Would you repeat the same plan?',
    questionEs: '¿Qué hiciste el fin de semana pasado? ¿Repetirías el mismo plan?',
    ideasEs: ['Dónde fuiste el sábado', 'Con quién estuviste', 'Un plan tranquilo el domingo'],
    usefulWords: ['different', 'restaurant', 'friend', 'tomorrow', 'usually'],
    modelAnswerEn: 'Last weekend I met two friends at a lovely restaurant on Saturday night. On Sunday the weather was quite cold, so I stayed at home, tidied my room and caught up on sleep. I would definitely repeat the plan because it felt relaxing.'
  },
  {
    id: 'wq-today-4',
    category: 'today',
    level: 'B1',
    questionEn: 'What did you eat yesterday and do you think it was healthy?',
    questionEs: '¿Qué comiste ayer y crees que fue saludable?',
    ideasEs: ['Desayuno y comida', 'Cena o algún capricho', 'Si cambiarías algo hoy'],
    usefulWords: ['vegetable', 'comfortable', 'enough', 'already', 'exercise'],
    modelAnswerEn: 'Yesterday I had toast for breakfast and grilled chicken with rice for lunch. At night I was tired, so I ordered pizza, which was not very healthy. I need to drink enough water and do a bit more exercise tomorrow.'
  },
  {
    id: 'wq-today-5',
    category: 'today',
    level: 'B1',
    questionEn: 'Tell me about a message, call or conversation you had today.',
    questionEs: 'Cuéntame un mensaje, llamada o conversación que hayas tenido hoy.',
    ideasEs: ['Con quién hablaste', 'De qué trató', 'Qué decidisteis al final'],
    usefulWords: ['colleague', 'receive', 'answer', 'surprise', 'schedule'],
    modelAnswerEn: 'Earlier today I received a surprise call from a former colleague to catch up. We talked for twenty minutes about our new schedules and plans for Christmas. It was really nice to hear his voice again after so many months.'
  },
  {
    id: 'wq-today-6',
    category: 'today',
    level: 'B2',
    questionEn: 'If you could change one thing you did today, what would you have done differently?',
    questionEs: 'Si pudieras cambiar una cosa que hiciste hoy, ¿qué habrías hecho distinto?',
    ideasEs: ['Algo que dejaste para luego', 'Cómo te habría ahorrado tiempo', 'Qué harás mañana'],
    usefulWords: ['thought', 'although', 'beginning', 'necessary', 'until'],
    modelAnswerEn: 'Although today was productive, I wish I had started my main task right at the beginning of the morning. I kept putting it off until the afternoon, which made me rush. If I had planned better, I would have finished an hour earlier.'
  },
  {
    id: 'wq-today-7',
    category: 'today',
    level: 'B1',
    questionEn: 'How did you travel or move around today? Was there any delay?',
    questionEs: '¿Cómo te desplazaste hoy? ¿Hubo algún retraso o imprevisto?',
    ideasEs: ['A pie, coche, bus o tren', 'Tráfico o tiempo', 'Si llegaste puntual'],
    usefulWords: ['through', 'caught', 'early', 'minute', 'business'],
    modelAnswerEn: 'This morning I walked through the park and then caught the bus to the centre. Fortunately there were no delays, even though the traffic looked heavy at first. I arrived five minutes early, which always makes the day calmer.'
  },
  {
    id: 'wq-today-8',
    category: 'today',
    level: 'B2',
    questionEn: 'Write three things you still need to get done before tomorrow night.',
    questionEs: 'Escribe tres cosas que aún necesitas terminar antes de mañana por la noche.',
    ideasEs: ['Una tarea urgente', 'Un recado personal', 'Cómo vas a organizarlo'],
    usefulWords: ['tomorrow', 'writing', 'address', 'definitely', 'calendar'],
    modelAnswerEn: 'Before tomorrow night, I definitely need to reply to two emails, buy a present and update my calendar for next week. I am writing a short checklist right now so I do not forget anything important.'
  },

  // ---- De pequeño (8) ----
  {
    id: 'wq-child-1',
    category: 'childhood',
    level: 'B1',
    questionEn: 'What did you use to love doing when you were a child?',
    questionEs: '¿Qué te encantaba hacer cuando eras pequeño?',
    ideasEs: ['Juegos en la calle o en casa', 'Con quién jugabas', 'Por qué lo disfrutabas tanto'],
    usefulWords: ['used to', 'neighbour', 'outside', 'always', 'remember'],
    modelAnswerEn: 'When I was a child, I used to spend hours riding my bike with my neighbours until it got dark. We always made up games in the square and never wanted to go inside. I still remember how simple and happy those evenings felt.'
  },
  {
    id: 'wq-child-2',
    category: 'childhood',
    level: 'B1',
    questionEn: 'Describe your favourite Christmas memory from when you were young.',
    questionEs: 'Describe tu recuerdo favorito de Navidad cuando eras pequeño.',
    ideasEs: ['Con qué familia lo pasabas', 'Algún regalo especial', 'Comida o tradición'],
    usefulWords: ['Christmas', 'morning', 'wonderful', 'night', 'excited'],
    modelAnswerEn: 'My favourite Christmas memory is waking up very early after a night when I could barely sleep. My family gathered at my grandparents’ house and the living room smelled of great food. Even the smallest gift felt wonderful back then.'
  },
  {
    id: 'wq-child-3',
    category: 'childhood',
    level: 'B1',
    questionEn: 'What was your best friend like at school, and do you still keep in touch?',
    questionEs: '¿Cómo era tu mejor amigo del colegio y seguís en contacto?',
    ideasEs: ['Cómo os conocisteis', 'Qué teníais en común', 'Si habláis hoy en día'],
    usefulWords: ['friend', 'laugh', 'different', 'believe', 'quiet'],
    modelAnswerEn: 'My best friend at school was quiet in class but really funny outside. We used to share snacks and walk home together every afternoon. Even though we live in different cities now, I cannot believe how easily we still talk.'
  },
  {
    id: 'wq-child-4',
    category: 'childhood',
    level: 'B1',
    questionEn: 'What food did you hate as a kid that you actually enjoy eating now?',
    questionEs: '¿Qué comida odiabas de pequeño que ahora en realidad disfrutas?',
    ideasEs: ['Qué plato o verdura era', 'Cómo te la hacían', 'Cuándo empezaste a comerla'],
    usefulWords: ['actually', 'restaurant', 'weird', 'taste', 'enough'],
    modelAnswerEn: 'As a kid, I thought spinach and mushrooms tasted really weird and I refused to touch them. Now I actually order them quite often at restaurants. It is funny how your taste changes once you grow up and cook for yourself.'
  },
  {
    id: 'wq-child-5',
    category: 'childhood',
    level: 'B1',
    questionEn: 'Tell me about a family holiday from your childhood that you still remember.',
    questionEs: 'Cuéntame unas vacaciones en familia de tu infancia que aún recuerdes.',
    ideasEs: ['Dónde ibais', 'Cómo llegabais allí', 'Una anécdota concreta'],
    usefulWords: ['accommodation', 'beach', 'flight', 'bright', 'funny'],
    modelAnswerEn: 'Every August my family rented small accommodation near the coast for two weeks. The days were bright and hot, and we spent all morning swimming until lunch. I still laugh remembering the summer my dad lost his flip-flops in a huge wave.'
  },
  {
    id: 'wq-child-6',
    category: 'childhood',
    level: 'B1',
    questionEn: 'Which school subject did you find the hardest, and which did you enjoy most?',
    questionEs: '¿Qué asignatura te parecía más difícil y cuál te gustaba más?',
    ideasEs: ['Una que se te daba fatal', 'Un profe que te marcó', 'Cómo influyó en ti'],
    usefulWords: ['knowledge', 'interesting', 'written', 'careful', 'Wednesday'],
    modelAnswerEn: 'I always found history dates hard to remember, especially before a written exam every Wednesday. On the other hand, PE and science were really interesting to me. Looking back, a patient teacher can make all the difference.'
  },
  {
    id: 'wq-child-7',
    category: 'childhood',
    level: 'B2',
    questionEn: 'How was your daily routine at age 12 different from your life today?',
    questionEs: '¿En qué se diferenciaba tu rutina a los 12 años de tu vida actual?',
    ideasEs: ['Horarios y responsabilidades', 'Uso de móviles/internet', 'Qué echas de menos'],
    usefulWords: ['although', 'technology', 'achieve', 'environment', 'separate'],
    modelAnswerEn: 'At twelve my days were much simpler because I had no bills or major responsibilities. Although we had less technology back then, we spent far more time outdoors. Nowadays I enjoy my independence, yet I miss having long afternoons free.'
  },
  {
    id: 'wq-child-8',
    category: 'childhood',
    level: 'B2',
    questionEn: 'Did you ever do something mischievous as a child and get caught?',
    questionEs: '¿Hiciste alguna travesura de pequeño y te pillaron?',
    ideasEs: ['Qué hiciste', 'Quién te descubrió', 'Qué pasó después'],
    usefulWords: ['caught', 'embarrassed', 'promise', 'doubt', 'listen'],
    modelAnswerEn: 'Once I tried to bake biscuits without asking anyone and covered the whole kitchen in flour. Obviously I got caught the second my mum walked in. I felt really embarrassed, but after cleaning up together we laughed about it.'
  },

  // ---- Rutinas y planes (8) ----
  {
    id: 'wq-rout-1',
    category: 'routines',
    level: 'B1',
    questionEn: 'Describe your ideal lazy Sunday from morning until night.',
    questionEs: 'Describe tu domingo perfecto de descanso de la mañana a la noche.',
    ideasEs: ['Desayuno sin prisa', 'Paseo o deporte suave', 'Plan de sofá o cena'],
    usefulWords: ['comfortable', 'quiet', 'morning', 'night', 'beautiful'],
    modelAnswerEn: 'My ideal Sunday starts late with strong coffee and a comfortable breakfast at home. Then I would go for a quiet walk in a beautiful park before lunch. In the evening I love watching a good film and going to night sleep early.'
  },
  {
    id: 'wq-rout-2',
    category: 'routines',
    level: 'B1',
    questionEn: 'What are your plans for the next holiday or Christmas break?',
    questionEs: '¿Qué planes tienes para las próximas vacaciones o Navidad?',
    ideasEs: ['Si viajas o te quedas', 'Gente que quieres ver', 'Algo que quieras descansar o hacer'],
    usefulWords: ['Christmas', 'tomorrow', 'flight', 'recommend', 'family'],
    modelAnswerEn: 'For the next Christmas break I plan to slow down and spend quality time with family and friends. If I can find a cheap flight, I might visit a new city for a few days too. Mostly, I just want to rest and recharge.'
  },
  {
    id: 'wq-rout-3',
    category: 'routines',
    level: 'B1',
    questionEn: 'How do you usually relax after a stressful week?',
    questionEs: '¿Cómo sueles desconectar después de una semana estresante?',
    ideasEs: ['Música, serie o deporte', 'Salir a tomar algo', 'Tiempo sin pantallas'],
    usefulWords: ['exercise', 'piece', 'useful', 'disappoint', 'already'],
    modelAnswerEn: 'After a tough week, going to the gym or taking a long walk is really useful for clearing my head. Later I enjoy listening to music or having a piece of cake while watching comedy. Switching off my phone helps a lot too.'
  },
  {
    id: 'wq-rout-4',
    category: 'routines',
    level: 'B1',
    questionEn: 'Talk about a country or city you would love to visit and why.',
    questionEs: 'Habla de un país o ciudad que te encantaría visitar y por qué.',
    ideasEs: ['Qué te atrae de allí', 'Comida o paisajes', 'Cuándo te gustaría ir'],
    usefulWords: ['foreign', 'language', 'island', 'weather', 'people'],
    modelAnswerEn: 'I would love to visit Scotland or Ireland because the landscapes look amazing and the people seem very friendly. Even though the weather can be rainy, exploring a foreign island and trying local food sounds exciting. I hope to go next spring.'
  },
  {
    id: 'wq-rout-5',
    category: 'routines',
    level: 'B1',
    questionEn: 'Are you a morning person or a night owl? Explain your routine.',
    questionEs: '¿Eres más de madrugar o de trasnochar? Explica tu rutina.',
    ideasEs: ['A qué hora rindes mejor', 'Tu primera hora del día', 'A qué hora te acuestas'],
    usefulWords: ['night', 'morning', 'usually', 'tired', 'habit'],
    modelAnswerEn: 'I am definitely more of a night owl, although my job forces me to wake up early during the week. At night I feel calmer and more focused when reading or writing. Still, building a steady morning habit has improved my energy.'
  },
  {
    id: 'wq-rout-6',
    category: 'routines',
    level: 'B1',
    questionEn: 'Recommend a film, series or song you enjoyed recently.',
    questionEs: 'Recomienda una película, serie o canción que hayas disfrutado hace poco.',
    ideasEs: ['De qué trata sin spoilers', 'Por qué te enganchó', 'A quién se la recomendarías'],
    usefulWords: ['recommend', 'interesting', 'beginning', 'surprise', 'really'],
    modelAnswerEn: 'I recently watched a thriller series and I strongly recommend it if you like mysteries. The beginning is a bit slow, but soon every episode ends with a big surprise. It is really interesting to watch in original English.'
  },
  {
    id: 'wq-rout-7',
    category: 'routines',
    level: 'B2',
    questionEn: 'What new habit are you trying to build right now, and is it working?',
    questionEs: '¿Qué hábito nuevo intentas crear ahora y te está funcionando?',
    ideasEs: ['Qué hábito es', 'Cuándo lo haces', 'Qué te cuesta más'],
    usefulWords: ['writing', 'definitely', 'careful', 'achieve', 'experience'],
    modelAnswerEn: 'Right now I am trying to practise writing in English for ten minutes every evening. Keeping it short definitely makes it easier to stick to, even when I am tired. I already notice I feel more confident with common words.'
  },
  {
    id: 'wq-rout-8',
    category: 'routines',
    level: 'B2',
    questionEn: 'Do you prefer cooking at home or eating out? Why?',
    questionEs: '¿Prefieres cocinar en casa o comer fuera? ¿Por qué?',
    ideasEs: ['Precio y salud', 'Comodidad', 'En qué ocasiones sales a cenar'],
    usefulWords: ['restaurant', 'receipt', 'healthy', 'prefer', 'whether'],
    modelAnswerEn: 'During the week I prefer cooking at home because it is cheaper, healthier and faster. However, eating out at a restaurant on Friday feels like a nice treat. It depends on whether I have the energy to clean the kitchen afterwards.'
  },

  // ---- Opinión B1–B2 (8) ----
  {
    id: 'wq-op-1',
    category: 'opinions',
    level: 'B2',
    questionEn: 'Would you rather work from home or in an office? Give two reasons.',
    questionEs: '¿Preferirías teletrabajar o ir a la oficina? Da dos razones.',
    ideasEs: ['Ahorro de transporte', 'Compañerismo y desconexión', 'Modelo híbrido'],
    usefulWords: ['comfortable', 'colleague', 'environment', 'though', 'necessary'],
    modelAnswerEn: 'Personally, a hybrid model works best for me. Working from home saves commuting time and feels comfortable, though going to the office makes it easier to chat with colleagues. A balance between both is necessary for staying motivated.'
  },
  {
    id: 'wq-op-2',
    category: 'opinions',
    level: 'B2',
    questionEn: 'What advice would you give a Spanish friend moving to the UK for the first time?',
    questionEs: '¿Qué consejo le darías a un amigo español que se muda por primera vez a Reino Unido?',
    ideasEs: ['Vivienda y transporte', 'Idioma real y acentos', 'Costumbres y clima'],
    usefulWords: ['accommodation', 'weather', 'necessary', 'definitely', 'queue'],
    modelAnswerEn: 'If a friend moved to the UK, I would tell them to check accommodation carefully before paying any deposit. Also, buy a good raincoat because the weather changes quickly, and always respect the queue. Most importantly, practise real everyday English without fear of mistakes.'
  },
  {
    id: 'wq-op-3',
    category: 'opinions',
    level: 'B2',
    questionEn: 'Do you think smartphones have improved our friendships or made them worse?',
    questionEs: '¿Crees que los móviles han mejorado o empeorado nuestras amistades?',
    ideasEs: ['Ventaja de distancia', 'Menos atención en persona', 'Equilibrio'],
    usefulWords: ['friend', 'actually', 'disappoint', 'notice', 'important'],
    modelAnswerEn: 'Smartphones are great for keeping in touch with friends who live far away. However, it can actually be disappointing when everyone checks their screen during dinner. Overall, technology helps only if we remember to be present.'
  },
  {
    id: 'wq-op-4',
    category: 'opinions',
    level: 'B2',
    questionEn: 'Write about a mistake you made in the past and what you learnt from it.',
    questionEs: 'Escribe sobre un error del pasado y qué aprendiste de él.',
    ideasEs: ['Qué ocurrió', 'Por qué pasó', 'Qué haces distinto ahora'],
    usefulWords: ['experience', 'thought', 'careful', 'receive', 'weight'],
    modelAnswerEn: 'A few years ago I signed a rental contract without reading every clause carefully. Later I had an unpleasant surprise with extra fees when moving out. Since that experience, I always double-check important documents before agreeing.'
  },
  {
    id: 'wq-op-5',
    category: 'opinions',
    level: 'B2',
    questionEn: 'Is it better to earn more money or to have more free time? Why?',
    questionEs: '¿Es mejor ganar más dinero o tener más tiempo libre? ¿Por qué?',
    ideasEs: ['Seguridad básica', 'Estrés y salud', 'Punto intermedio'],
    usefulWords: ['important', 'enough', 'business', 'wonderful', 'especially'],
    modelAnswerEn: 'Once you earn enough money to pay your bills comfortably, free time becomes much more valuable. Spending weekends stressed about business emails is not worth it, especially while you are young and energetic. Time with loved ones matters most.'
  },
  {
    id: 'wq-op-6',
    category: 'opinions',
    level: 'B2',
    questionEn: 'How is learning English today different from learning it at school?',
    questionEs: '¿En qué se diferencia aprender inglés hoy de aprenderlo en el colegio?',
    ideasEs: ['Series, apps y juegos', 'Menos memorización aburrida', 'Escribir a diario'],
    usefulWords: ['language', 'writing', 'useful', 'listen', 'especially'],
    modelAnswerEn: 'At school we spent too much time filling in grammar sheets without really speaking the language. Today it is far easier to listen to real podcasts, watch series and practise writing daily. Repetition in small doses is especially useful.'
  },
  {
    id: 'wq-op-7',
    category: 'opinions',
    level: 'B2',
    questionEn: 'Write about a small challenge you overcame that makes you proud.',
    questionEs: 'Escribe sobre un pequeño reto que superaste y del que te sientes orgulloso.',
    ideasEs: ['Cuál era el miedo', 'Qué esfuerzo hiciste', 'Cómo te sentiste después'],
    usefulWords: ['achieve', 'doubt', 'through', 'written', 'bright'],
    modelAnswerEn: 'Moving out and dealing with paperwork in a foreign language felt scary at first. There were days when I had doubts, yet I kept going step by step. Overcoming that taught me I can achieve much more than I think.'
  },
  {
    id: 'wq-op-8',
    category: 'opinions',
    level: 'B2',
    questionEn: 'What can ordinary people do every week to protect the environment?',
    questionEs: '¿Qué puede hacer la gente normal cada semana para cuidar el medio ambiente?',
    ideasEs: ['Transporte y consumo', 'Reciclaje y comida', 'Pequeños cambios constantes'],
    usefulWords: ['environment', 'government', 'necessary', 'separate', 'especially'],
    modelAnswerEn: 'While big changes from the government are necessary, ordinary people can also help every day. Taking public transport, avoiding food waste and separating recycling properly really add up. Consistency is especially important here.'
  }
];

// ============================================================================
// 2. PALABRAS TRAMPA DE ORTOGRAFÍA (72: 18 por categoría)
// ============================================================================
export const SPELLING_TRAP_ITEMS: SpellingTrapItem[] = [
  // ---- -ght y mudas (18) ----
  { id: 'sp-1', word: 'night', es: 'noche', pron: 'náit', sentenceEn: 'I slept really well last ___.', wrongVariants: ['nigth', 'nhigt', 'nigt'], ruleEs: 'El bloque -ight va siempre en ese orden: G-H-T (G y H son mudas).', category: 'silent_ght', level: 'B1' },
  { id: 'sp-2', word: 'Christmas', es: 'Navidad', pron: 'krís-mas', sentenceEn: 'We always visit family at ___.', wrongVariants: ['Cristmash', 'Crhistmas', 'Chrismas'], ruleEs: 'Empieza por CH-R, lleva T muda en medio (-stm-) y acaba en -as (sin H final).', category: 'silent_ght', level: 'B1' },
  { id: 'sp-3', word: 'tonight', es: 'esta noche', pron: 'tu-náit', sentenceEn: 'Are you cooking pasta ___?', wrongVariants: ['tonigth', 'tonigt', 'tonhite'], ruleEs: 'Es "to" + "night": termina en -IGHT (G-H-T).', category: 'silent_ght', level: 'B1' },
  { id: 'sp-4', word: 'thought', es: 'pensé / pensamiento', pron: 'zót', sentenceEn: 'I ___ the meeting started at ten.', wrongVariants: ['thougth', 'thougt', 'thot'], ruleEs: 'O-U-G-H-T: la O y la U van delante y acaba en -GHT.', category: 'silent_ght', level: 'B1' },
  { id: 'sp-5', word: 'through', es: 'a través de', pron: 'zrú', sentenceEn: 'We walked ___ the park to the station.', wrongVariants: ['throuhg', 'throug', 'trhough'], ruleEs: 'Termina en -OUGH (suena "u") y empieza por T-H-R.', category: 'silent_ght', level: 'B1' },
  { id: 'sp-6', word: 'though', es: 'aunque / sin embargo', pron: 'dóu', sentenceEn: 'It was cold; I enjoyed the walk ___.', wrongVariants: ['thouhg', 'thoug', 'thohg'], ruleEs: 'Igual que through pero sin la R: T-H-O-U-G-H.', category: 'silent_ght', level: 'B2' },
  { id: 'sp-7', word: 'although', es: 'aunque', pron: 'ol-dóu', sentenceEn: '___ it rained, we went out.', wrongVariants: ['althougth', 'altough', 'allthough'], ruleEs: 'Una sola L (al-) + though (-OUGH). Nunca -t al final.', category: 'silent_ght', level: 'B1' },
  { id: 'sp-8', word: 'enough', es: 'suficiente', pron: 'i-náf', sentenceEn: 'Do we have ___ milk for tomorrow?', wrongVariants: ['enought', 'enuf', 'enougth'], ruleEs: 'Acaba en -GH (suena /f/) sin T final.', category: 'silent_ght', level: 'B1' },
  { id: 'sp-9', word: 'weight', es: 'peso', pron: 'uéit', sentenceEn: 'Check the ___ of your suitcase first.', wrongVariants: ['weigth', 'weigt', 'wieght'], ruleEs: 'Primero E-I y luego G-H-T (no -gth).', category: 'silent_ght', level: 'B2' },
  { id: 'sp-10', word: 'height', es: 'altura', pron: 'háit', sentenceEn: 'What is the ___ of that building?', wrongVariants: ['heigth', 'hieght', 'heigt'], ruleEs: 'Igual que weight pero con H delante: H-E-I-G-H-T.', category: 'silent_ght', level: 'B2' },
  { id: 'sp-11', word: 'flight', es: 'vuelo', pron: 'fláit', sentenceEn: 'Our ___ was delayed by an hour.', wrongVariants: ['fligth', 'fligt', 'flihgt'], ruleEs: 'Familia -IGHT (como night, light, right): G-H-T.', category: 'silent_ght', level: 'B1' },
  { id: 'sp-12', word: 'bright', es: 'brillante / luminoso', pron: 'bráit', sentenceEn: 'It was a ___ sunny morning.', wrongVariants: ['brigth', 'brigt', 'brihgt'], ruleEs: 'Familia -IGHT: siempre G-H-T al final.', category: 'silent_ght', level: 'B1' },
  { id: 'sp-13', word: 'daughter', es: 'hija', pron: 'dó-ter', sentenceEn: 'Their ___ just started university.', wrongVariants: ['daugther', 'dauter', 'dauhgter'], ruleEs: 'Empieza por D-A-U y sigue -GHT-ER.', category: 'silent_ght', level: 'B1' },
  { id: 'sp-14', word: 'neighbour', es: 'vecino (UK)', pron: 'néi-ber', sentenceEn: 'Our ___ lent us a ladder.', wrongVariants: ['nieghbour', 'neigbour', 'neihgbour'], ruleEs: 'Empieza por N-E-I-G-H (GH muda) + -bour en británico.', category: 'silent_ght', level: 'B1' },
  { id: 'sp-15', word: 'caught', es: 'pillé / cogí (pasado de catch)', pron: 'kót', sentenceEn: 'I ___ the last bus home.', wrongVariants: ['caugth', 'cautgh', 'caughtt'], ruleEs: 'A-U-G-H-T: la U y la G-H van antes de la T final.', category: 'silent_ght', level: 'B1' },
  { id: 'sp-16', word: 'knowledge', es: 'conocimiento', pron: 'nó-lich', sentenceEn: 'She has great ___ of local history.', wrongVariants: ['nowlege', 'knowlege', 'knowledg'], ruleEs: 'K muda al inicio (know-) + D muda antes de -GE (-ledge).', category: 'silent_ght', level: 'B2' },
  { id: 'sp-17', word: 'Wednesday', es: 'miércoles', pron: 'uéns-dei', sentenceEn: 'We play football every ___.', wrongVariants: ['Wensday', 'Wednesdy', 'Wedensday'], ruleEs: 'Truco: léelo por dentro como "WED-NES-DAY" (D muda).', category: 'silent_ght', level: 'B1' },
  { id: 'sp-18', word: 'answer', es: 'respuesta / responder', pron: 'án-ser', sentenceEn: 'He gave a clear ___ in class.', wrongVariants: ['anwser', 'anser', 'answre'], ruleEs: 'Lleva W muda después de la S: A-N-S-W-E-R.', category: 'silent_ght', level: 'B1' },

  // ---- Letras dobles (18) ----
  { id: 'sp-19', word: 'writing', es: 'escribiendo / escritura', pron: 'rái-ting', sentenceEn: 'I am ___ a short text in English.', wrongVariants: ['writting', 'writeing', 'wriiting'], ruleEs: 'Solo UNA T (una T = vocal larga /ai/). "Written" sí lleva dos T.', category: 'double_letters', level: 'B1' },
  { id: 'sp-20', word: 'written', es: 'escrito (participio)', pron: 'rí-ten', sentenceEn: 'Have you ___ the email yet?', wrongVariants: ['writen', 'writtten', 'writtn'], ruleEs: 'El participio lleva DOS T (vocal corta /i/): wri-TT-en.', category: 'double_letters', level: 'B1' },
  { id: 'sp-21', word: 'tomorrow', es: 'mañana', pron: 'tu-mó-rou', sentenceEn: 'Let us meet ___ morning.', wrongVariants: ['tomorow', 'tommorow', 'tommorrrow'], ruleEs: 'UNA M y DOS R: to-M-o-RR-ow.', category: 'double_letters', level: 'B1' },
  { id: 'sp-22', word: 'different', es: 'diferente', pron: 'dí-frent', sentenceEn: 'They live in a ___ part of town.', wrongVariants: ['diferent', 'diffrent', 'differant'], ruleEs: 'DOS F y una E en medio que casi no suena: di-FF-er-ent.', category: 'double_letters', level: 'B1' },
  { id: 'sp-23', word: 'necessary', es: 'necesario', pron: 'né-se-se-ri', sentenceEn: 'Is a jacket ___ tonight?', wrongVariants: ['necesary', 'neccessary', 'neccesary'], ruleEs: 'Truco de la camisa: 1 cuello (C) y 2 mangas (SS) → ne-C-e-SS-ary.', category: 'double_letters', level: 'B2' },
  { id: 'sp-24', word: 'accommodation', es: 'alojamiento', pron: 'a-ko-mo-déi-shon', sentenceEn: 'We booked cheap ___ near the station.', wrongVariants: ['acomodation', 'accomodation', 'acommodation'], ruleEs: 'DOS C y DOS M: a-CC-o-MM-odation.', category: 'double_letters', level: 'B2' },
  { id: 'sp-25', word: 'recommend', es: 'recomendar', pron: 're-ko-ménd', sentenceEn: 'Can you ___ a good local pub?', wrongVariants: ['recomend', 'reccomend', 'reccommend'], ruleEs: 'UNA C y DOS M: re-C-o-MM-end.', category: 'double_letters', level: 'B2' },
  { id: 'sp-26', word: 'really', es: 'realmente / de verdad', pron: 'rí-a-li', sentenceEn: 'That exam was ___ tough.', wrongVariants: ['realy', 'relly', 'reallly'], ruleEs: 'Real + -ly = DOS L: rea-LL-y.', category: 'double_letters', level: 'B1' },
  { id: 'sp-27', word: 'until', es: 'hasta', pron: 'an-tíl', sentenceEn: 'Wait here ___ I get back.', wrongVariants: ['untill', 'untyl', 'utnil'], ruleEs: 'Solo UNA L al final: un-ti-L (till sí lleva dos).', category: 'double_letters', level: 'B1' },
  { id: 'sp-28', word: 'always', es: 'siempre', pron: 'ól-ueis', sentenceEn: 'She ___ brings her own mug.', wrongVariants: ['allways', 'alwais', 'alwayss'], ruleEs: 'Cuando "all" se une a otra palabra pierde una L: AL-ways.', category: 'double_letters', level: 'B1' },
  { id: 'sp-29', word: 'already', es: 'ya', pron: 'ol-ré-di', sentenceEn: 'I have ___ finished the report.', wrongVariants: ['allready', 'alredy', 'allredy'], ruleEs: 'Una sola L al inicio: AL-ready.', category: 'double_letters', level: 'B1' },
  { id: 'sp-30', word: 'useful', es: 'útil', pron: 'iús-ful', sentenceEn: 'This dictionary is very ___.', wrongVariants: ['usefull', 'usful', 'usefule'], ruleEs: 'El sufijo -ful lleva SIEMPRE una sola L.', category: 'double_letters', level: 'B1' },
  { id: 'sp-31', word: 'careful', es: 'cuidadoso', pron: 'kér-ful', sentenceEn: 'Be ___ on the icy pavement.', wrongVariants: ['carefull', 'carful', 'carefule'], ruleEs: 'Care + -ful: conserva la E y solo UNA L.', category: 'double_letters', level: 'B1' },
  { id: 'sp-32', word: 'wonderful', es: 'maravilloso', pron: 'uán-der-ful', sentenceEn: 'We had a ___ time in Cardiff.', wrongVariants: ['wonderfull', 'wonderfule', 'wunderful'], ruleEs: 'Wonder + -ful: una sola L al final.', category: 'double_letters', level: 'B1' },
  { id: 'sp-33', word: 'disappoint', es: 'decepcionar', pron: 'di-sa-póint', sentenceEn: 'I do not want to ___ you.', wrongVariants: ['dissappoint', 'disapoint', 'dissapoint'], ruleEs: 'UNA S y DOS P: di-S-a-PP-oint.', category: 'double_letters', level: 'B2' },
  { id: 'sp-34', word: 'embarrassed', es: 'avergonzado', pron: 'im-bá-rast', sentenceEn: 'He felt ___ after forgetting her name.', wrongVariants: ['embarased', 'embarrased', 'embarassed'], ruleEs: 'DOS R y DOS S: emba-RR-a-SS-ed.', category: 'double_letters', level: 'B2' },
  { id: 'sp-35', word: 'address', es: 'dirección', pron: 'a-drés', sentenceEn: 'Write down your full UK ___.', wrongVariants: ['adress', 'addres', 'adres'], ruleEs: 'DOS D y DOS S: a-DD-re-SS.', category: 'double_letters', level: 'B1' },
  { id: 'sp-36', word: 'beginning', es: 'comienzo / principio', pron: 'bi-guí-ning', sentenceEn: 'The ___ of the film was brilliant.', wrongVariants: ['begining', 'beggining', 'beginin'], ruleEs: 'Una G y DOS N: be-G-i-NN-ing.', category: 'double_letters', level: 'B1' },

  // ---- Vocales e ie/ei (18) ----
  { id: 'sp-37', word: 'because', es: 'porque', pron: 'bi-kós', sentenceEn: 'I stayed home ___ I was ill.', wrongVariants: ['becuase', 'becouse', 'beacuse'], ruleEs: 'Truco: Big Elephants Can Always Understand Small Elephants (B-E-C-A-U-S-E).', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-38', word: 'friend', es: 'amigo', pron: 'frénd', sentenceEn: 'A close ___ helped me move flats.', wrongVariants: ['freind', 'frend', 'friemd'], ruleEs: 'I antes de E: fri-END (acaba en "end").', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-39', word: 'believe', es: 'creer', pron: 'bi-lív', sentenceEn: 'I cannot ___ how fast this year went.', wrongVariants: ['beleive', 'belive', 'beleave'], ruleEs: 'I antes de E: recuerda "beLIEve" (lleva "lie" dentro).', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-40', word: 'receive', es: 'recibir', pron: 'ri-sív', sentenceEn: 'Did you ___ my parcel today?', wrongVariants: ['recieve', 'receve', 'resieve'], ruleEs: 'Después de C va E antes de I: re-C-EI-ve.', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-41', word: 'achieve', es: 'lograr / conseguir', pron: 'a-chív', sentenceEn: 'You can ___ B2 with daily practice.', wrongVariants: ['acheive', 'achive', 'acheave'], ruleEs: 'Sin C antes → I antes de E: a-ch-IE-ve.', category: 'vowels_ie', level: 'B2' },
  { id: 'sp-42', word: 'piece', es: 'trozo / pedazo', pron: 'pís', sentenceEn: 'Would you like a ___ of cake?', wrongVariants: ['peice', 'pice', 'peese'], ruleEs: 'Truco: "a PIEce of pie" (empieza por P-I-E).', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-43', word: 'beautiful', es: 'hermoso / bonito', pron: 'biú-ti-ful', sentenceEn: 'We saw a ___ sunset by the river.', wrongVariants: ['beatiful', 'beautifull', 'beutiful'], ruleEs: 'Empieza por E-A-U (b-EAU-tiful) y acaba en una sola L.', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-44', word: 'people', es: 'gente / personas', pron: 'pí-pol', sentenceEn: 'Lots of ___ attended the concert.', wrongVariants: ['poeple', 'peple', 'peopel'], ruleEs: 'E-O en medio (pe-O-ple) y acaba en -ple.', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-45', word: 'restaurant', es: 'restaurante', pron: 'rés-tront', sentenceEn: 'We booked a table at an Italian ___.', wrongVariants: ['resturant', 'restaraunt', 'restorant'], ruleEs: 'A-U en medio (rest-AU-rant), no -ura-.', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-46', word: 'February', es: 'febrero', pron: 'féb-ru-e-ri', sentenceEn: 'My birthday is in ___.', wrongVariants: ['Febuary', 'Februry', 'Febrary'], ruleEs: 'Tiene DOS R aunque la primera casi no se diga: Feb-R-ua-R-y.', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-47', word: 'foreign', es: 'extranjero', pron: 'fó-rin', sentenceEn: 'She speaks two ___ languages.', wrongVariants: ['foriegn', 'foreing', 'forign'], ruleEs: 'Excepción con E-I y G muda: for-EI-GN.', category: 'vowels_ie', level: 'B2' },
  { id: 'sp-48', word: 'weird', es: 'raro / extraño', pron: 'uíard', sentenceEn: 'That noise sounded really ___.', wrongVariants: ['wierd', 'werd', 'wiard'], ruleEs: 'Excepción famosa: W-E-I-R-D (E antes de I).', category: 'vowels_ie', level: 'B2' },
  { id: 'sp-49', word: 'quiet', es: 'silencioso / tranquilo', pron: 'kuái-et', sentenceEn: 'This street is lovely and ___ at dusk.', wrongVariants: ['quite', 'quyet', 'queit'], ruleEs: 'E antes de T (qui-ET = tranquilo). Quite = bastante.', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-50', word: 'quite', es: 'bastante', pron: 'kuáit', sentenceEn: 'The flat is ___ close to the tube.', wrongVariants: ['quiet', 'qite', 'quitte'], ruleEs: 'T antes de E (qui-TE = bastante). Quiet = silencio.', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-51', word: 'weather', es: 'tiempo atmosférico', pron: 'ué-der', sentenceEn: 'British ___ changes every hour.', wrongVariants: ['wether', 'wheather', 'weahter'], ruleEs: 'Clima lleva E-A y NO lleva H detrás de W: w-EA-ther.', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-52', word: 'whether', es: 'si (duda / opción)', pron: 'ué-der', sentenceEn: 'I am not sure ___ he is coming.', wrongVariants: ['wether', 'wheather', 'wehter'], ruleEs: 'Duda ("si o no") lleva H tras W y no lleva A: wH-ether.', category: 'vowels_ie', level: 'B2' },
  { id: 'sp-53', word: 'queue', es: 'cola / fila (UK)', pron: 'kiú', sentenceEn: 'There was a huge ___ outside the bank.', wrongVariants: ['que', 'queu', 'qeue'], ruleEs: 'Q + U-E-U-E: las cuatro vocales finales se repiten (UE + UE).', category: 'vowels_ie', level: 'B1' },
  { id: 'sp-54', word: 'receipt', es: 'ticket / recibo', pron: 'ri-sít', sentenceEn: 'Keep the ___ in case you return it.', wrongVariants: ['reciept', 'recipt', 'resipt'], ruleEs: 'Tras C va E-I + P muda antes de T: re-C-EI-P-t.', category: 'vowels_ie', level: 'B2' },

  // ---- Cotidianas B1–B2 (18) ----
  { id: 'sp-55', word: 'definitely', es: 'definitivamente / sin duda', pron: 'dé-fi-nit-li', sentenceEn: 'I will ___ come to your party.', wrongVariants: ['definately', 'definitly', 'definetly'], ruleEs: 'Viene de "finite" (con I, nunca A): de-FINITE-ly.', category: 'daily_b1_b2', level: 'B1' },
  { id: 'sp-56', word: 'business', es: 'negocio / trabajo', pron: 'bís-nis', sentenceEn: 'She runs a small online ___.', wrongVariants: ['buisness', 'busines', 'bussiness'], ruleEs: 'Busy → busi-NESS (una S en medio, dos al final).', category: 'daily_b1_b2', level: 'B1' },
  { id: 'sp-57', word: 'government', es: 'gobierno', pron: 'gá-vern-ment', sentenceEn: 'The ___ announced new rail funding.', wrongVariants: ['goverment', 'govenment', 'governmet'], ruleEs: 'Viene de "govern": NO olvides la N antes de -ment.', category: 'daily_b1_b2', level: 'B2' },
  { id: 'sp-58', word: 'environment', es: 'medio ambiente', pron: 'in-vái-ron-ment', sentenceEn: 'We must protect the ___.', wrongVariants: ['enviroment', 'enviornment', 'envirnment'], ruleEs: 'Lleva N antes de M: en-vi-RON-ment.', category: 'daily_b1_b2', level: 'B2' },
  { id: 'sp-59', word: 'interesting', es: 'interesante', pron: 'ín-tres-ting', sentenceEn: 'That podcast was really ___.', wrongVariants: ['intresting', 'intersting', 'interestin'], ruleEs: 'Se pronuncia rápido pero se escribe completa: inter-EST-ing.', category: 'daily_b1_b2', level: 'B1' },
  { id: 'sp-60', word: 'comfortable', es: 'cómodo', pron: 'kámf-ta-bol', sentenceEn: 'These boots are very ___.', wrongVariants: ['confortable', 'comftable', 'comfortble'], ruleEs: 'En inglés va con M (nunca N como en español): co-M-fort-able.', category: 'daily_b1_b2', level: 'B1' },
  { id: 'sp-61', word: 'important', es: 'importante', pron: 'im-pór-tant', sentenceEn: 'Sleep is ___ when learning.', wrongVariants: ['inportant', 'importent', 'importnt'], ruleEs: 'M antes de P y termina en -ANT.', category: 'daily_b1_b2', level: 'B1' },
  { id: 'sp-62', word: 'exercise', es: 'ejercicio', pron: 'ék-ser-sais', sentenceEn: 'Daily ___ boosts your mood.', wrongVariants: ['excercise', 'exersice', 'excersise'], ruleEs: 'Sin C después de la X: ex-er-C-ise.', category: 'daily_b1_b2', level: 'B1' },
  { id: 'sp-63', word: 'experience', es: 'experiencia', pron: 'ik-spí-ri-ens', sentenceEn: 'Working abroad is a great ___.', wrongVariants: ['experiance', 'expirience', 'exprience'], ruleEs: 'Acaba en -ENCE (con E, no -ance).', category: 'daily_b1_b2', level: 'B1' },
  { id: 'sp-64', word: 'language', es: 'idioma / lengua', pron: 'lán-guich', sentenceEn: 'Consistency is key in any ___.', wrongVariants: ['langauge', 'lenguage', 'languaje'], ruleEs: 'Empieza por LAN- y termina en -GUAGE (sin J).', category: 'daily_b1_b2', level: 'B1' },
  { id: 'sp-65', word: 'schedule', es: 'horario / agenda', pron: 'shé-diul', sentenceEn: 'We checked the train ___ online.', wrongVariants: ['shedule', 'scedule', 'schdule'], ruleEs: 'Empieza por S-C-H-E-D-U-L-E (lleva C muda).', category: 'daily_b1_b2', level: 'B2' },
  { id: 'sp-66', word: 'colleague', es: 'compañero de trabajo', pron: 'kó-lig', sentenceEn: 'A ___ covered my shift yesterday.', wrongVariants: ['coleague', 'colleage', 'collegue'], ruleEs: 'DOS L + -EAGUE (como "league"): co-LL-eague.', category: 'daily_b1_b2', level: 'B2' },
  { id: 'sp-67', word: 'separate', es: 'separar / separado', pron: 'sé-pa-ret', sentenceEn: 'Please put glass in a ___ bin.', wrongVariants: ['seperate', 'seprate', 'separat'], ruleEs: 'Tiene "A RAT" dentro: sep-A-R-A-T-e.', category: 'daily_b1_b2', level: 'B2' },
  { id: 'sp-68', word: 'surprise', es: 'sorpresa', pron: 'ser-práis', sentenceEn: 'The party was a huge ___.', wrongVariants: ['suprise', 'surprize', 'surprice'], ruleEs: 'Tiene DOS R (suR-pRise) y termina en -SE.', category: 'daily_b1_b2', level: 'B1' },
  { id: 'sp-69', word: 'island', es: 'isla', pron: 'ái-land', sentenceEn: 'We spent a week on a quiet ___.', wrongVariants: ['iland', 'iseland', 'islnd'], ruleEs: 'La S es totalmente muda: i-S-land.', category: 'daily_b1_b2', level: 'B1' },
  { id: 'sp-70', word: 'listen', es: 'escuchar', pron: 'lí-sen', sentenceEn: 'Try to ___ carefully to the accents.', wrongVariants: ['lisen', 'listn', 'lissten'], ruleEs: 'Lleva T muda en medio: lis-T-en.', category: 'daily_b1_b2', level: 'B1' },
  { id: 'sp-71', word: 'doubt', es: 'duda / dudar', pron: 'dáut', sentenceEn: 'There is no ___ she will pass.', wrongVariants: ['dout', 'dobut', 'dowbt'], ruleEs: 'La B es muda antes de la T: dou-B-t.', category: 'daily_b1_b2', level: 'B2' },
  { id: 'sp-72', word: 'especially', es: 'especialmente', pron: 'is-pé-sha-li', sentenceEn: 'It gets dark early, ___ in winter.', wrongVariants: ['especialy', 'expecially', 'especialli'], ruleEs: 'Empieza por E-S (no EX-) y acaba en DOS L: especia-LL-y.', category: 'daily_b1_b2', level: 'B1' }
];
