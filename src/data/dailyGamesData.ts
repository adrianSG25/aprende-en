import {
  CefrFilter,
  ConnectionsGroup,
  MiniGameMeta,
  QuickQuestion,
  WordleEntry
} from '../types/dailyGames';
import { seededShuffle } from '../services/dailyGamesStorage';

export const MINI_GAMES_META: MiniGameMeta[] = [
  {
    id: 'wordle',
    title: 'Wordle EN',
    shortSubtitle: 'Palabra de 5 letras',
    description: 'Adivina una palabra útil B1–B2 en 6 intentos con pistas de color y ejemplo en contexto.',
    ruleSummary: 'Verde: letra y sitio · Ámbar: está en otra posición · Gris: no aparece.',
    dailyTargetLabel: '1 palabra · 6 intentos',
    accentTone: 'pine'
  },
  {
    id: 'connections',
    title: 'Conexiones',
    shortSubtitle: '4 grupos de 4',
    description: 'Agrupa 16 términos en 4 categorías ocultas de vocabulario, colocaciones o phrasal verbs.',
    ruleSummary: 'Tienes 4 vidas. Si 3 de 4 son del mismo grupo, te avisamos.',
    dailyTargetLabel: '4 grupos · 4 vidas',
    accentTone: 'accent'
  },
  {
    id: 'phrasal',
    title: 'Phrasal Flash',
    shortSubtitle: 'Verbo + partícula',
    description: 'Elige el phrasal verb natural para completar frases reales de calle, trabajo y viaje.',
    ruleSummary: 'Pulsa 1–4 para responder y Enter para saltar a la siguiente al instante.',
    dailyTargetLabel: '8 frases',
    accentTone: 'brass'
  },
  {
    id: 'traps',
    title: 'Trampa o Acierto',
    shortSubtitle: 'False friends y colocaciones',
    description: 'Caza los fallos clásicos de hispanohablantes: actually vs currently, borrow vs lend, make vs do.',
    ruleSummary: 'Rondas rápidas de 4 opciones con explicación directa de la trampa.',
    dailyTargetLabel: '8 trampas',
    accentTone: 'crimson'
  },
  {
    id: 'grammar',
    title: 'Hueco Exprés',
    shortSubtitle: 'Use of English B1–B2',
    description: 'Entrena condicionales, modales pasados, pasiva, conectores e inversión en segundos.',
    ruleSummary: 'Formato tipo examen Cambridge pero ágil y repetitivo para fijar estructuras.',
    dailyTargetLabel: '8 huecos',
    accentTone: 'tarmac'
  }
];

// ============================================================================
// 1. WORDLE EN — 120 palabras únicas de 5 letras (60 B1 + 60 B2)
// ============================================================================
export const WORDLE_B1_B2_WORDS: WordleEntry[] = [
  // ---- B1 (60) ----
  { word: 'avoid', level: 'B1', es: 'evitar', hint: 'Mantenerse lejos de algo o impedir que ocurra.', exampleEn: 'I try to avoid driving during rush hour.', exampleEs: 'Intento evitar conducir en hora punta.' },
  { word: 'blame', level: 'B1', es: 'culpar', hint: 'Decir que alguien es responsable de un fallo.', exampleEn: "Don't blame me for the delayed train.", exampleEs: 'No me culpes por el tren retrasado.' },
  { word: 'brief', level: 'B1', es: 'breve / conciso', hint: 'Que dura muy poco o tiene pocas palabras.', exampleEn: 'We had a brief chat after the meeting.', exampleEs: 'Tuvimos una charla breve tras la reunión.' },
  { word: 'broad', level: 'B1', es: 'amplio / ancho', hint: 'De gran extensión o que abarca mucho.', exampleEn: 'She has a broad range of skills.', exampleEs: 'Tiene una amplia gama de habilidades.' },
  { word: 'claim', level: 'B1', es: 'afirmar / reclamar', hint: 'Asegurar algo o pedir un reembolso.', exampleEn: 'He claims he forgot about the email.', exampleEs: 'Afirma que se olvidó del correo.' },
  { word: 'crowd', level: 'B1', es: 'multitud', hint: 'Gran grupo de personas en el mismo sitio.', exampleEn: 'A huge crowd waited outside the stadium.', exampleEs: 'Una gran multitud esperaba fuera del estadio.' },
  { word: 'delay', level: 'B1', es: 'retraso / retrasar', hint: 'Hacer que algo ocurra más tarde de lo previsto.', exampleEn: 'There is a twenty-minute delay on the bus.', exampleEs: 'Hay un retraso de veinte minutos en el autobús.' },
  { word: 'doubt', level: 'B1', es: 'duda / dudar', hint: 'No estar seguro de que algo sea cierto.', exampleEn: 'I doubt they will finish before Friday.', exampleEs: 'Dudo que terminen antes del viernes.' },
  { word: 'eager', level: 'B1', es: 'ansioso / ilusionado', hint: 'Con muchas ganas de hacer algo.', exampleEn: 'They are eager to start their new job.', exampleEs: 'Tienen muchas ganas de empezar su nuevo trabajo.' },
  { word: 'fault', level: 'B1', es: 'culpa / fallo', hint: 'Error o defecto; también responsabilidad de algo malo.', exampleEn: "It wasn't your fault the laptop crashed.", exampleEs: 'No fue culpa tuya que se colgara el portátil.' },
  { word: 'fetch', level: 'B1', es: 'ir a buscar / traer', hint: 'Ir a un sitio por algo y volver con ello.', exampleEn: 'Could you fetch the keys from the hall?', exampleEs: '¿Podrías ir a buscar las llaves del recibidor?' },
  { word: 'grant', level: 'B1', es: 'beca / conceder', hint: 'Ayuda económica para estudiar o dar permiso.', exampleEn: 'She got a grant to study in Bristol.', exampleEs: 'Consiguió una beca para estudiar en Bristol.' },
  { word: 'habit', level: 'B1', es: 'hábito / costumbre', hint: 'Algo que haces casi siempre sin pensarlo.', exampleEn: 'Reading daily is a great habit.', exampleEs: 'Leer a diario es un gran hábito.' },
  { word: 'issue', level: 'B1', es: 'asunto / problema', hint: 'Tema importante o pequeño fallo técnico.', exampleEn: 'We fixed the payment issue quickly.', exampleEs: 'Resolvimos el problema del pago rápido.' },
  { word: 'match', level: 'B1', es: 'combinar / partido', hint: 'Quedar bien dos cosas o un encuentro deportivo.', exampleEn: 'Your scarf matches your coat nicely.', exampleEs: 'Tu bufanda combina bien con tu abrigo.' },
  { word: 'occur', level: 'B1', es: 'ocurrir / suceder', hint: 'Sinónimo algo más formal de happen.', exampleEn: 'The outage occurred around midnight.', exampleEs: 'El corte ocurrió sobre medianoche.' },
  { word: 'prove', level: 'B1', es: 'demostrar / probar', hint: 'Mostrar con hechos que algo es verdad.', exampleEn: 'He tried to prove his point with data.', exampleEs: 'Intentó demostrar su argumento con datos.' },
  { word: 'queue', level: 'B1', es: 'cola / hacer cola', hint: 'Palabra muy británica para esperar en fila.', exampleEn: 'We stood in the queue for half an hour.', exampleEs: 'Estuvimos haciendo cola media hora.' },
  { word: 'quite', level: 'B1', es: 'bastante', hint: 'Grado moderado; no confundir con quiet.', exampleEn: 'The flat is quite close to the tube.', exampleEs: 'El piso está bastante cerca del metro.' },
  { word: 'reach', level: 'B1', es: 'alcanzar / llegar', hint: 'Llegar a un lugar, cifra o acuerdo.', exampleEn: 'We finally reached the station on time.', exampleEs: 'Al fin llegamos a la estación a tiempo.' },
  { word: 'rough', level: 'B1', es: 'áspero / aproximado', hint: 'Poco suave o un cálculo sin detalle exacto.', exampleEn: 'Give me a rough estimate of the cost.', exampleEs: 'Dame un cálculo aproximado del coste.' },
  { word: 'scale', level: 'B1', es: 'escala / báscula', hint: 'Tamaño relativo de algo o aparato para pesar.', exampleEn: 'The project grew on a huge scale.', exampleEs: 'El proyecto creció a gran escala.' },
  { word: 'share', level: 'B1', es: 'compartir / cuota', hint: 'Dividir algo entre varias personas o publicarlo.', exampleEn: 'We share a flat near Camden.', exampleEs: 'Compartimos un piso cerca de Camden.' },
  { word: 'shift', level: 'B1', es: 'turno / cambio', hint: 'Horario laboral o leve desplazamiento.', exampleEn: 'I am working the night shift this week.', exampleEs: 'Trabajo en el turno de noche esta semana.' },
  { word: 'skill', level: 'B1', es: 'habilidad / destreza', hint: 'Capacidad que se gana con práctica.', exampleEn: 'Listening is a key language skill.', exampleEs: 'Escuchar es una habilidad clave en idiomas.' },
  { word: 'solve', level: 'B1', es: 'resolver', hint: 'Encontrar la solución a un problema o puzle.', exampleEn: 'Let us solve this before lunch.', exampleEs: 'Resolvamos esto antes de comer.' },
  { word: 'spare', level: 'B1', es: 'libre / de repuesto', hint: 'Tiempo sobrante o una llave extra.', exampleEn: 'Do you have a spare charger?', exampleEs: '¿Tienes un cargador de repuesto?' },
  { word: 'spend', level: 'B1', es: 'gastar / pasar tiempo', hint: 'Usar dinero o dedicar horas a algo.', exampleEn: 'We spent the weekend in Brighton.', exampleEs: 'Pasamos el fin de semana en Brighton.' },
  { word: 'split', level: 'B1', es: 'dividir / partir', hint: 'Separar en partes, como la cuenta del pub.', exampleEn: 'Shall we split the bill evenly?', exampleEs: '¿Dividimos la cuenta a partes iguales?' },
  { word: 'staff', level: 'B1', es: 'personal / plantilla', hint: 'Las personas que trabajan en un lugar.', exampleEn: 'The hotel staff were super helpful.', exampleEs: 'El personal del hotel fue muy atento.' },
  { word: 'stage', level: 'B1', es: 'etapa / escenario', hint: 'Fase de un proceso o donde actúa una banda.', exampleEn: 'We are at the final stage of hiring.', exampleEs: 'Estamos en la fase final de contratación.' },
  { word: 'stick', level: 'B1', es: 'pegar / mantenerse fiel', hint: 'Adherir algo o seguir un plan sin rendirse.', exampleEn: 'Stick to the plan and you will pass.', exampleEs: 'Sigue el plan y aprobarás.' },
  { word: 'store', level: 'B1', es: 'guardar / tienda', hint: 'Almacenar objetos o datos; también comercio.', exampleEn: 'Where do you store the winter coats?', exampleEs: '¿Dónde guardas los abrigos de invierno?' },
  { word: 'stuff', level: 'B1', es: 'cosas / trastos', hint: 'Palabra muy informal para objetos o asuntos.', exampleEn: 'Leave your stuff on the sofa.', exampleEs: 'Deja tus cosas en el sofá.' },
  { word: 'taste', level: 'B1', es: 'sabor / probar', hint: 'Lo que notas al comer o tu preferencia personal.', exampleEn: 'We have the same taste in films.', exampleEs: 'Tenemos el mismo gusto en películas.' },
  { word: 'throw', level: 'B1', es: 'lanzar / tirar', hint: 'Arrojar algo con la mano o deshacerse de ello.', exampleEn: 'Do not throw away that receipt.', exampleEs: 'No tires ese recibo.' },
  { word: 'tough', level: 'B1', es: 'duro / difícil', hint: 'Exigente, complicado o resistente.', exampleEn: 'That exam was really tough.', exampleEs: 'Ese examen fue realmente difícil.' },
  { word: 'track', level: 'B1', es: 'pista / seguir', hint: 'Sendero, canción o controlar un pedido.', exampleEn: 'You can track your parcel online.', exampleEs: 'Puedes seguir tu paquete en línea.' },
  { word: 'trade', level: 'B1', es: 'comercio / intercambiar', hint: 'Comprar y vender bienes o cambiar algo por otro.', exampleEn: 'Foreign trade grew last quarter.', exampleEs: 'El comercio exterior creció el trimestre pasado.' },
  { word: 'treat', level: 'B1', es: 'tratar / capricho', hint: 'Cómo te comportas con alguien o un pequeño premio.', exampleEn: 'Tonight is my treat, put your card away.', exampleEs: 'Esta noche invito yo, guarda la tarjeta.' },
  { word: 'trend', level: 'B1', es: 'tendencia', hint: 'Dirección general o moda actual.', exampleEn: 'Remote work is a lasting trend.', exampleEs: 'El teletrabajo es una tendencia duradera.' },
  { word: 'trust', level: 'B1', es: 'confiar / confianza', hint: 'Creer que alguien es honesto y fiable.', exampleEn: 'I trust her judgment completely.', exampleEs: 'Confío plenamente en su criterio.' },
  { word: 'twice', level: 'B1', es: 'dos veces', hint: 'El doble de una vez.', exampleEn: 'Check the postcode twice before sending.', exampleEs: 'Revisa el código postal dos veces antes de enviar.' },
  { word: 'usual', level: 'B1', es: 'habitual / normal', hint: 'Lo que pasa la mayoría de las veces.', exampleEn: 'We met at the usual pub on Friday.', exampleEs: 'Quedamos en el pub de siempre el viernes.' },
  { word: 'value', level: 'B1', es: 'valor / valorar', hint: 'Importancia o precio justo de algo.', exampleEn: 'That shop offers great value for money.', exampleEs: 'Esa tienda ofrece muy buena relación calidad-precio.' },
  { word: 'waste', level: 'B1', es: 'malgastar / residuo', hint: 'Usar mal tiempo, comida o dinero.', exampleEn: 'Do not waste water while brushing your teeth.', exampleEs: 'No malgastes agua al lavarte los dientes.' },
  { word: 'weigh', level: 'B1', es: 'pesar', hint: 'Medir cuántos kilos tiene algo o evaluar pros.', exampleEn: 'Remember to weigh your suitcase first.', exampleEs: 'Acuérdate de pesar la maleta primero.' },
  { word: 'worth', level: 'B1', es: 'merecer la pena / valor', hint: 'Muy usado en la expresión "it is ... trying".', exampleEn: 'That museum is well worth a visit.', exampleEs: 'Ese museo merece mucho la pena visitarlo.' },
  { word: 'youth', level: 'B1', es: 'juventud', hint: 'Etapa de la vida cuando eres joven.', exampleEn: 'She played rugby in her youth.', exampleEs: 'Jugó al rugby en su juventud.' },
  { word: 'allow', level: 'B1', es: 'permitir', hint: 'Dejar que alguien haga algo.', exampleEn: 'They do not allow dogs inside the café.', exampleEs: 'No permiten perros dentro de la cafetería.' },
  { word: 'apply', level: 'B1', es: 'solicitar / aplicar', hint: 'Pedir un trabajo o beca por escrito.', exampleEn: 'I applied for three roles this week.', exampleEs: 'Solicité tres puestos esta semana.' },
  { word: 'argue', level: 'B1', es: 'discutir / argumentar', hint: 'No estar de acuerdo y hablar con enfado.', exampleEn: 'They rarely argue about money.', exampleEs: 'Rara vez discuten por dinero.' },
  { word: 'aware', level: 'B1', es: 'consciente', hint: 'Saber que algo existe o está ocurriendo.', exampleEn: 'Are you aware of the new timetable?', exampleEs: '¿Eres consciente del nuevo horario?' },
  { word: 'basis', level: 'B1', es: 'base / fundamento', hint: 'El apoyo principal de una idea o rutina.', exampleEn: 'We meet on a weekly basis.', exampleEs: 'Nos reunimos con frecuencia semanal.' },
  { word: 'bench', level: 'B1', es: 'banco (asiento)', hint: 'Asiento largo de un parque o del gimnasio.', exampleEn: 'Let us sit on that bench in the park.', exampleEs: 'Sentémonos en ese banco del parque.' },
  { word: 'blend', level: 'B1', es: 'mezcla / mezclar', hint: 'Unir sabores, estilos o colores con suavidad.', exampleEn: 'This tea is a blend of Assam and Ceylon.', exampleEs: 'Este té es una mezcla de Assam y Ceilán.' },
  { word: 'boost', level: 'B1', es: 'impulsar / empuje', hint: 'Aumentar ánimo, energía o ventas.', exampleEn: 'A short walk can boost your mood.', exampleEs: 'Un paseo corto puede levantarte el ánimo.' },
  { word: 'bound', level: 'B1', es: 'seguro que / rumbo a', hint: 'Muy usado en "is ... to happen".', exampleEn: 'Prices are bound to rise next year.', exampleEs: 'Los precios seguramente subirán el año que viene.' },
  { word: 'brand', level: 'B1', es: 'marca', hint: 'Nombre comercial de un producto o empresa.', exampleEn: 'Which coffee brand do you usually buy?', exampleEs: '¿Qué marca de café sueles comprar?' },
  { word: 'cause', level: 'B1', es: 'causa / provocar', hint: 'La razón por la que pasa algo.', exampleEn: 'Heavy rain caused huge traffic jams.', exampleEs: 'La lluvia fuerte provocó enormes atascos.' },

  // ---- B2 (60) ----
  { word: 'adapt', level: 'B2', es: 'adaptarse', hint: 'Ajustarse a nuevas condiciones o entorno.', exampleEn: 'You will adapt quickly to the London weather.', exampleEs: 'Te adaptarás rápido al clima de Londres.' },
  { word: 'admit', level: 'B2', es: 'admitir / reconocer', hint: 'Aceptar que algo es verdad aunque cueste.', exampleEn: 'He had to admit he was wrong.', exampleEs: 'Tuvo que admitir que estaba equivocado.' },
  { word: 'alter', level: 'B2', es: 'alterar / modificar', hint: 'Cambiar ligeramente un plan o prenda.', exampleEn: 'We had to alter our travel route.', exampleEs: 'Tuvimos que modificar nuestra ruta de viaje.' },
  { word: 'ample', level: 'B2', es: 'amplio / suficiente y de sobra', hint: 'Más que bastante (espacio, tiempo, pruebas).', exampleEn: 'There is ample time to grab a coffee.', exampleEs: 'Hay tiempo de sobra para pillar un café.' },
  { word: 'arise', level: 'B2', es: 'surgir', hint: 'Aparecer un problema o situación inesperada.', exampleEn: 'New questions arose during the debate.', exampleEs: 'Surgieron nuevas preguntas durante el debate.' },
  { word: 'asset', level: 'B2', es: 'activo / gran ventaja', hint: 'Algo valioso que aporta beneficio.', exampleEn: 'Speaking two languages is a real asset.', exampleEs: 'Hablar dos idiomas es una gran ventaja.' },
  { word: 'bleak', level: 'B2', es: 'sombrío / desolador', hint: 'Sin esperanza o clima muy frío y gris.', exampleEn: 'The forecast looks bleak this weekend.', exampleEs: 'La previsión pinta muy gris este fin de semana.' },
  { word: 'blunt', level: 'B2', es: 'brusco / sin filo', hint: 'Alguien demasiado directo sin rodeos.', exampleEn: 'To be blunt, the draft needs a rewrite.', exampleEs: 'Para ser franco, el borrador necesita reescribirse.' },
  { word: 'brisk', level: 'B2', es: 'vivo / ligero / fresco', hint: 'Un paseo rápido o aire fresco y animoso.', exampleEn: 'We went for a brisk walk before dinner.', exampleEs: 'Dimos un paseo a paso ligero antes de cenar.' },
  { word: 'cease', level: 'B2', es: 'cesar / dejar de', hint: 'Sinónimo formal de stop.', exampleEn: 'The company ceased trading last March.', exampleEs: 'La empresa dejó de operar en marzo pasado.' },
  { word: 'clash', level: 'B2', es: 'chocar / coincidir mal', hint: 'Conflicto o dos citas a la misma hora.', exampleEn: 'Both lectures clash on Tuesday morning.', exampleEs: 'Ambas clases se solapan el martes por la mañana.' },
  { word: 'cling', level: 'B2', es: 'aferrarse', hint: 'Sujetarse con fuerza a algo o a una idea.', exampleEn: 'They cling to outdated rules.', exampleEs: 'Se aferran a normas anticuadas.' },
  { word: 'craft', level: 'B2', es: 'oficio / elaborar', hint: 'Trabajo hecho con habilidad o artesanía.', exampleEn: 'It takes years to master this craft.', exampleEs: 'Lleva años dominar este oficio.' },
  { word: 'crisp', level: 'B2', es: 'crujiente / nítido / fresco', hint: 'Una patata, una mañana fría o una voz clara.', exampleEn: 'It was a crisp autumn morning.', exampleEs: 'Era una mañana fresca y clara de otoño.' },
  { word: 'dense', level: 'B2', es: 'denso / espeso', hint: 'Niebla espesa o texto cargado de datos.', exampleEn: 'Dense fog delayed several flights.', exampleEs: 'Una niebla densa retrasó varios vuelos.' },
  { word: 'deter', level: 'B2', es: 'disuadir', hint: 'Hacer que alguien decida no hacer algo.', exampleEn: 'High fees often deter new customers.', exampleEs: 'Las tarifas altas suelen disuadir a nuevos clientes.' },
  { word: 'draft', level: 'B2', es: 'borrador / corriente de aire', hint: 'Primera versión escrita antes de pulirla.', exampleEn: 'Send me the first draft by Tuesday.', exampleEs: 'Envíame el primer borrador antes del martes.' },
  { word: 'dread', level: 'B2', es: 'temer muchísimo', hint: 'Sentir pavor ante algo que va a llegar.', exampleEn: 'I always dread Monday morning alarms.', exampleEs: 'Siempre temo la alarma del lunes por la mañana.' },
  { word: 'dwell', level: 'B2', es: 'dar vueltas / residir', hint: 'En "do not ... on the past".', exampleEn: 'Do not dwell on minor mistakes.', exampleEs: 'No te quedes dándole vueltas a fallos menores.' },
  { word: 'enact', level: 'B2', es: 'promulgar / aprobar ley', hint: 'Convertir una norma en ley oficial.', exampleEn: 'Parliament plans to enact the bill soon.', exampleEs: 'El parlamento planea promulgar la ley pronto.' },
  { word: 'equip', level: 'B2', es: 'equipar / preparar', hint: 'Dar herramientas o conocimientos necesarios.', exampleEn: 'The course equips you for real interviews.', exampleEs: 'El curso te prepara para entrevistas reales.' },
  { word: 'evade', level: 'B2', es: 'evadir / esquivar', hint: 'Evitar responder una pregunta o cumplir algo.', exampleEn: 'The minister tried to evade the question.', exampleEs: 'El ministro intentó esquivar la pregunta.' },
  { word: 'exert', level: 'B2', es: 'ejercer (presión/esfuerzo)', hint: 'Aplicar influencia o esfuerzo físico.', exampleEn: 'Do not exert too much pressure on him.', exampleEs: 'No ejerzas demasiada presión sobre él.' },
  { word: 'flair', level: 'B2', es: 'talento natural / estilo', hint: 'Don especial para hacer algo con gracia.', exampleEn: 'She has a real flair for storytelling.', exampleEs: 'Tiene un talento natural para contar historias.' },
  { word: 'forge', level: 'B2', es: 'forjar / falsificar', hint: 'Construir un vínculo sólido o copiar una firma.', exampleEn: 'They forged a strong partnership.', exampleEs: 'Forjaron una alianza sólida.' },
  { word: 'frail', level: 'B2', es: 'frágil / delicado', hint: 'Persona débil o salud delicada.', exampleEn: 'My grandad is becoming quite frail.', exampleEs: 'Mi abuelo se está volviendo bastante frágil.' },
  { word: 'fraud', level: 'B2', es: 'fraude / estafa', hint: 'Engaño ilegal para conseguir dinero.', exampleEn: 'Always report suspected card fraud.', exampleEs: 'Denuncia siempre cualquier sospecha de fraude con tarjeta.' },
  { word: 'gauge', level: 'B2', es: 'medir / calibrar', hint: 'Evaluar la reacción o tamaño de algo.', exampleEn: 'It is hard to gauge public opinion early.', exampleEs: 'Es difícil medir la opinión pública tan pronto.' },
  { word: 'glare', level: 'B2', es: 'mirar mal / deslumbrar', hint: 'Mirada fija y enfadada o luz muy molesta.', exampleEn: 'The low sun caused a nasty glare.', exampleEs: 'El sol bajo provocaba un deslumbramiento molesto.' },
  { word: 'grasp', level: 'B2', es: 'comprender / agarrar', hint: 'Entender una idea compleja al vuelo.', exampleEn: 'He quickly grasped the main concept.', exampleEs: 'Captó enseguida el concepto principal.' },
  { word: 'grief', level: 'B2', es: 'duelo / gran pena', hint: 'Tristeza profunda tras una pérdida.', exampleEn: 'The community shared her grief.', exampleEs: 'La comunidad compartió su pena.' },
  { word: 'harsh', level: 'B2', es: 'duro / severo', hint: 'Crítica muy dura o invierno implacable.', exampleEn: 'That criticism felt a bit harsh.', exampleEs: 'Esa crítica me pareció un poco dura.' },
  { word: 'haste', level: 'B2', es: 'prisa excesiva', hint: 'Apuro que suele provocar errores.', exampleEn: 'In his haste, he left his passport behind.', exampleEs: 'Con las prisas, se dejó el pasaporte.' },
  { word: 'havoc', level: 'B2', es: 'estragos / caos', hint: 'Muy común en "wreak ..." tras una tormenta.', exampleEn: 'The storm wreaked havoc on the rails.', exampleEs: 'La tormenta causó estragos en las vías.' },
  { word: 'hence', level: 'B2', es: 'por lo tanto / de ahí', hint: 'Conector formal de consecuencia.', exampleEn: 'It rained nonstop, hence the cancellation.', exampleEs: 'Llovió sin parar; de ahí la cancelación.' },
  { word: 'hoist', level: 'B2', es: 'izar / levantar', hint: 'Subir algo pesado con cuerda o esfuerzo.', exampleEn: 'They hoisted the flag above the hall.', exampleEs: 'Izaron la bandera sobre el edificio.' },
  { word: 'irony', level: 'B2', es: 'ironía', hint: 'Contraste curioso entre lo esperado y lo real.', exampleEn: 'The irony is that he got lost using GPS.', exampleEs: 'La ironía es que se perdió usando el GPS.' },
  { word: 'knack', level: 'B2', es: 'maña / facilidad especial', hint: 'Habilidad innata: "have a ... for".', exampleEn: 'She has a knack for fixing old bikes.', exampleEs: 'Tiene mucha maña para arreglar bicis viejas.' },
  { word: 'lapse', level: 'B2', es: 'despiste / lapso', hint: 'Fallo momentáneo de memoria o atención.', exampleEn: 'Sorry, it was a brief lapse in concentration.', exampleEs: 'Perdón, fue un breve despiste de concentración.' },
  { word: 'lucid', level: 'B2', es: 'lúcido / muy claro', hint: 'Explicación fácil de seguir y brillante.', exampleEn: 'She gave a lucid overview of the law.', exampleEs: 'Dio un resumen muy claro de la ley.' },
  { word: 'merge', level: 'B2', es: 'fusionar / unirse', hint: 'Dos empresas o carriles que se juntan en uno.', exampleEn: 'The two lanes merge ahead.', exampleEs: 'Los dos carriles se unen más adelante.' },
  { word: 'mourn', level: 'B2', es: 'lamentar / guardar luto', hint: 'Sentir pena por alguien que ya no está.', exampleEn: 'Fans gathered to mourn the singer.', exampleEs: 'Los seguidores se reunieron para llorar al cantante.' },
  { word: 'naive', level: 'B2', es: 'ingenuo', hint: 'Confiar demasiado por falta de experiencia.', exampleEn: 'I was naive to believe that advert.', exampleEs: 'Fui ingenuo por creerme ese anuncio.' },
  { word: 'niche', level: 'B2', es: 'nicho / especializado', hint: 'Mercado pequeño muy específico.', exampleEn: 'They found a profitable niche online.', exampleEs: 'Encontraron un nicho rentable en internet.' },
  { word: 'onset', level: 'B2', es: 'inicio / comienzo', hint: 'Arranque de algo negativo como el invierno.', exampleEn: 'Check your heating before the onset of frost.', exampleEs: 'Revisa la calefacción antes de que lleguen las heladas.' },
  { word: 'peril', level: 'B2', es: 'peligro grave', hint: 'Sinónimo literario/formal de danger.', exampleEn: 'Drivers ignored the peril on icy roads.', exampleEs: 'Los conductores ignoraron el peligro del hielo.' },
  { word: 'plead', level: 'B2', es: 'suplicar / declararse', hint: 'Pedir desesperadamente o en un juicio.', exampleEn: 'He decided to plead guilty in court.', exampleEs: 'Decidió declararse culpable ante el tribunal.' },
  { word: 'pluck', level: 'B2', es: 'armarse de valor / arrancar', hint: 'Común en "... up the courage".', exampleEn: 'She plucked up the courage to ask.', exampleEs: 'Se armó de valor para preguntar.' },
  { word: 'poise', level: 'B2', es: 'aplomo / serenidad', hint: 'Mantener la calma y elegancia bajo presión.', exampleEn: 'He handled the interview with real poise.', exampleEs: 'Llevó la entrevista con muchísimo aplomo.' },
  { word: 'prone', level: 'B2', es: 'propenso a', hint: 'En "be ... to mistakes / delays".', exampleEn: 'This old bridge is prone to flooding.', exampleEs: 'Este puente viejo es propenso a inundarse.' },
  { word: 'quirk', level: 'B2', es: 'peculiaridad / manía', hint: 'Rasgo curioso o extraño de alguien o algo.', exampleEn: 'Every language has its own quirks.', exampleEs: 'Cada idioma tiene sus propias peculiaridades.' },
  { word: 'realm', level: 'B2', es: 'ámbito / reino', hint: 'Campo o terreno: "within the ... of possibility".', exampleEn: 'That idea is outside the realm of reality.', exampleEs: 'Esa idea está fuera de toda realidad.' },
  { word: 'rigid', level: 'B2', es: 'rígido / inflexible', hint: 'Norma o persona que no acepta cambios.', exampleEn: 'Their refund policy is far too rigid.', exampleEs: 'Su política de devoluciones es demasiado rígida.' },
  { word: 'scorn', level: 'B2', es: 'desprecio / despreciar', hint: 'Rechazo abierto con tono burlón.', exampleEn: 'Critics poured scorn on the proposal.', exampleEs: 'Los críticos ridiculizaron la propuesta.' },
  { word: 'sheer', level: 'B2', es: 'puro / absoluto', hint: 'Enfatiza tamaño o intensidad: "... luck".', exampleEn: 'We finished early through sheer teamwork.', exampleEs: 'Terminamos pronto por puro trabajo en equipo.' },
  { word: 'shrug', level: 'B2', es: 'encogerse de hombros', hint: 'Gesto cuando no sabes o no te importa.', exampleEn: 'He gave a shrug and walked away.', exampleEs: 'Se encogió de hombros y se fue.' },
  { word: 'slump', level: 'B2', es: 'desplome / caída brusca', hint: 'Bajada fuerte en ventas o ánimo.', exampleEn: 'Tourism suffered a slump last winter.', exampleEs: 'El turismo sufrió un desplome el invierno pasado.' },
  { word: 'sober', level: 'B2', es: 'sobrio / serio', hint: 'Sin alcohol o tono sereno y realista.', exampleEn: 'It was a sober reflection on the budget.', exampleEs: 'Fue una reflexión seria sobre el presupuesto.' },
  { word: 'spite', level: 'B2', es: 'rencor / a pesar de', hint: 'Muy frecuente en "in ... of".', exampleEn: 'In spite of the rain, everyone turned up.', exampleEs: 'A pesar de la lluvia, todos aparecieron.' },
  { word: 'stark', level: 'B2', es: 'crudo / marcado', hint: 'En "a ... contrast" entre dos cosas.', exampleEn: 'There is a stark contrast between the cities.', exampleEs: 'Hay un contraste muy marcado entre las ciudades.' },
  { word: 'surge', level: 'B2', es: 'repunte / oleada', hint: 'Subida repentina de demanda o energía.', exampleEn: 'There was a sudden surge in ticket sales.', exampleEs: 'Hubo un repunte repentino en la venta de entradas.' },
  { word: 'swift', level: 'B2', es: 'rápido / ágil', hint: 'Una respuesta o acción muy veloz.', exampleEn: 'Thanks for your swift reply this morning.', exampleEs: 'Gracias por tu rápida respuesta esta mañana.' },
  { word: 'terse', level: 'B2', es: 'seco / escueto', hint: 'Mensaje muy corto que suena poco amable.', exampleEn: 'She sent a terse two-word email.', exampleEs: 'Envió un correo escueto de dos palabras.' },
  { word: 'trait', level: 'B2', es: 'rasgo de carácter', hint: 'Característica estable de la personalidad.', exampleEn: 'Patience is her strongest trait.', exampleEs: 'La paciencia es su rasgo más fuerte.' },
  { word: 'tread', level: 'B2', es: 'pisar / andar con cuidado', hint: 'En "... carefully" cuando algo es delicado.', exampleEn: 'Tread carefully around that topic.', exampleEs: 'Anda con pies de plomo con ese tema.' },
  { word: 'truce', level: 'B2', es: 'tregua', hint: 'Pausa temporal en una pelea o discusión.', exampleEn: 'Both sides agreed to a brief truce.', exampleEs: 'Ambas partes acordaron una breve tregua.' },
  { word: 'vague', level: 'B2', es: 'vago / impreciso', hint: 'Sin detalles claros o difíciles de recordar.', exampleEn: 'He gave a vague answer about the deadline.', exampleEs: 'Dio una respuesta vaga sobre la fecha límite.' },
  { word: 'verge', level: 'B2', es: 'borde / punto de', hint: 'En "on the ... of" cuando casi ocurre algo.', exampleEn: 'She was on the verge of quitting.', exampleEs: 'Estuvo a punto de dimitir.' },
  { word: 'vivid', level: 'B2', es: 'vívido / intenso', hint: 'Un recuerdo nítido o color muy brillante.', exampleEn: 'I still have vivid memories of Cardiff.', exampleEs: 'Aún tengo recuerdos vívidos de Cardiff.' },
  { word: 'vouch', level: 'B2', es: 'responder por / avalar', hint: 'En "... for someone" para asegurar que es fiable.', exampleEn: 'I can vouch for his work ethic.', exampleEs: 'Puedo responder por su ética laboral.' },
  { word: 'weary', level: 'B2', es: 'fatigado / hastiado', hint: 'Muy cansado tras largo esfuerzo.', exampleEn: 'Travellers looked weary after the delay.', exampleEs: 'Los viajeros parecían agotados tras el retraso.' },
  { word: 'witty', level: 'B2', es: 'ingenioso / ocurrente', hint: 'Gracioso de forma inteligente y rápida.', exampleEn: 'He always makes witty remarks.', exampleEs: 'Siempre hace comentarios ingeniosos.' },
  { word: 'yearn', level: 'B2', es: 'anhelar', hint: 'Desear algo intensamente con nostalgia.', exampleEn: 'They yearn for a quiet life by the sea.', exampleEs: 'Anhelan una vida tranquila junto al mar.' },
  { word: 'yield', level: 'B2', es: 'rendir / ceder', hint: 'Producir resultados o dar paso.', exampleEn: 'The survey yielded surprising results.', exampleEs: 'La encuesta dio resultados sorprendentes.' }
];

// ============================================================================
// 2. CONEXIONES — 40 grupos de 4 términos (B1 y B2)
// ============================================================================
export const CONNECTIONS_GROUPS: ConnectionsGroup[] = [
  { id: 'c-make', title: 'Colocaciones con MAKE', explanationEs: 'En inglés se dice make a decision, make a mistake, make progress y make an effort.', level: 'B1', difficulty: 1, items: ['a decision', 'a mistake', 'progress', 'an effort'] },
  { id: 'c-do', title: 'Colocaciones con DO', explanationEs: 'Van con do: do research, do a favour, do the dishes y do harm.', level: 'B1', difficulty: 1, items: ['research', 'a favour', 'the dishes', 'harm'] },
  { id: 'c-take', title: 'Colocaciones con TAKE', explanationEs: 'Se combinan con take: take a risk, take notes, take advantage y take place.', level: 'B1', difficulty: 1, items: ['a risk', 'notes', 'advantage', 'place'] },
  { id: 'c-have', title: 'Colocaciones con HAVE', explanationEs: 'Se usan con have: have a word, have doubts, have in mind y have a nap.', level: 'B1', difficulty: 1, items: ['a word', 'doubts', 'in mind', 'a nap'] },
  { id: 'c-keep', title: 'Colocaciones con KEEP', explanationEs: 'Todas van con keep: keep in touch, keep a promise, keep calm y keep track.', level: 'B1', difficulty: 2, items: ['in touch', 'a promise', 'calm', 'track'] },
  { id: 'c-pay', title: 'Colocaciones con PAY', explanationEs: 'Se dice pay attention, pay a visit, pay a fine y pay respect.', level: 'B1', difficulty: 2, items: ['attention', 'a visit', 'a fine', 'respect'] },
  { id: 'c-contrast', title: 'Conectores de contraste', explanationEs: 'Introducen una idea opuesta: although, despite, however y whereas.', level: 'B1', difficulty: 2, items: ['although', 'despite', 'however', 'whereas'] },
  { id: 'c-cause', title: 'Conectores de consecuencia', explanationEs: 'Sirven para indicar resultado: therefore, consequently, hence y thus.', level: 'B2', difficulty: 3, items: ['therefore', 'consequently', 'hence', 'thus'] },
  { id: 'c-addition', title: 'Conectores de adición', explanationEs: 'Añaden argumentos extra: moreover, furthermore, besides y in addition.', level: 'B2', difficulty: 3, items: ['moreover', 'furthermore', 'besides', 'in addition'] },
  { id: 'c-pv-up', title: 'Phrasal verbs con UP', explanationEs: 'Todos funcionan con UP: give up, make up, show up y end up.', level: 'B1', difficulty: 2, items: ['give up', 'make up', 'show up', 'end up'] },
  { id: 'c-pv-off', title: 'Phrasal verbs con OFF', explanationEs: 'Todos usan OFF con sentido de cancelar o salir: call off, put off, set off y pay off.', level: 'B1', difficulty: 2, items: ['call off', 'put off', 'set off', 'pay off'] },
  { id: 'c-pv-down', title: 'Phrasal verbs con DOWN', explanationEs: 'Todos usan DOWN (reducir/fallar): break down, turn down, let down y cut down.', level: 'B1', difficulty: 2, items: ['break down', 'turn down', 'let down', 'cut down'] },
  { id: 'c-pv-out', title: 'Phrasal verbs con OUT', explanationEs: 'Todos llevan OUT (resolver/descartar): figure out, find out, rule out y carry out.', level: 'B2', difficulty: 3, items: ['figure out', 'find out', 'rule out', 'carry out'] },
  { id: 'c-extreme-adj', title: 'Adjetivos extremos (B2)', explanationEs: 'No llevan very; ya son intensos: exhausted, furious, freezing y filthy.', level: 'B2', difficulty: 2, items: ['exhausted', 'furious', 'freezing', 'filthy'] },
  { id: 'c-reporting', title: 'Verbos de estilo indirecto (B2)', explanationEs: 'Sustituyen a say con matiz exacto: deny, admit, claim y warn.', level: 'B2', difficulty: 3, items: ['deny', 'admit', 'claim', 'warn'] },
  { id: 'c-false-friends', title: 'Falsos amigos clásicos', explanationEs: 'No significan lo que parecen en español: actually, sensible, library y pretend.', level: 'B1', difficulty: 3, items: ['actually', 'sensible', 'library', 'pretend'] },
  { id: 'c-money-uk', title: 'Dinero y pagos en UK', explanationEs: 'Vocabulario cotidiano bancario/comercial: mortgage, overdraft, deposit y refund.', level: 'B2', difficulty: 2, items: ['mortgage', 'overdraft', 'deposit', 'refund'] },
  { id: 'c-office', title: 'Trabajo y oficina', explanationEs: 'Palabras frecuentes en contratos y trabajo diario: deadline, shift, redundancy y promotion.', level: 'B1', difficulty: 1, items: ['deadline', 'shift', 'redundancy', 'promotion'] },
  { id: 'c-travel', title: 'Aeropuerto y viaje', explanationEs: 'Términos clave al volar o viajar: boarding pass, luggage, customs y layover.', level: 'B1', difficulty: 1, items: ['boarding pass', 'luggage', 'customs', 'layover'] },
  { id: 'c-weather', title: 'Clima británico', explanationEs: 'Cuatro formas típicas de hablar del tiempo en UK: drizzle, gale, overcast y frost.', level: 'B2', difficulty: 2, items: ['drizzle', 'gale', 'overcast', 'frost'] },
  { id: 'c-personality-pos', title: 'Personalidad positiva', explanationEs: 'Rasgos positivos de carácter: reliable, open-minded, cheerful y considerate.', level: 'B1', difficulty: 1, items: ['reliable', 'open-minded', 'cheerful', 'considerate'] },
  { id: 'c-personality-neg', title: 'Personalidad negativa (B2)', explanationEs: 'Adjetivos críticos frecuentes: stubborn, arrogant, moody y selfish.', level: 'B2', difficulty: 2, items: ['stubborn', 'arrogant', 'moody', 'selfish'] },
  { id: 'c-crime-law', title: 'Justicia y noticias (B2)', explanationEs: 'Vocabulario de prensa y tribunales: verdict, witness, fine y suspect.', level: 'B2', difficulty: 3, items: ['verdict', 'witness', 'fine', 'suspect'] },
  { id: 'c-environment', title: 'Medio ambiente', explanationEs: 'Términos esenciales de ecología B1–B2: drought, emissions, wildlife y landfill.', level: 'B2', difficulty: 2, items: ['drought', 'emissions', 'wildlife', 'landfill'] },
  { id: 'c-health', title: 'Salud y síntomas', explanationEs: 'Palabras de consulta médica en UK: bruise, cough, prescription y sprain.', level: 'B1', difficulty: 2, items: ['bruise', 'cough', 'prescription', 'sprain'] },
  { id: 'c-housing-uk', title: 'Alquiler y casa en UK', explanationEs: 'Imprescindibles al buscar piso en Reino Unido: landlord, tenancy, council tax y bills.', level: 'B1', difficulty: 1, items: ['landlord', 'tenancy', 'council tax', 'bills'] },
  { id: 'c-prep-of', title: 'Adjetivos/verbos + OF', explanationEs: 'Siempre rigen la preposición of: accused, proud, aware y fond.', level: 'B2', difficulty: 4, items: ['accused', 'proud', 'aware', 'fond'] },
  { id: 'c-prep-on', title: 'Adjetivos/verbos + ON', explanationEs: 'Siempre van seguidos de on: keen, rely, insist y depend.', level: 'B1', difficulty: 4, items: ['keen', 'rely', 'insist', 'depend'] },
  { id: 'c-prep-in', title: 'Expresiones + IN', explanationEs: 'Expresiones fijas con in: succeed, interested, believe y involved.', level: 'B1', difficulty: 4, items: ['succeed', 'interested', 'believe', 'involved'] },
  { id: 'c-prep-for', title: 'Verbos + FOR', explanationEs: 'Rigen siempre for: apologize, blame, apply y wait.', level: 'B1', difficulty: 4, items: ['apologize', 'blame', 'apply', 'wait'] },
  { id: 'c-ing-verbs', title: 'Verbos seguidos de -ING', explanationEs: 'Detrás de estos verbos siempre va gerundio: avoid, enjoy, mind y suggest.', level: 'B1', difficulty: 3, items: ['avoid', 'enjoy', 'mind', 'suggest'] },
  { id: 'c-to-inf-verbs', title: 'Verbos seguidos de TO + inf', explanationEs: 'Piden infinitivo con to: afford, manage, refuse y promise.', level: 'B1', difficulty: 3, items: ['afford', 'manage', 'refuse', 'promise'] },
  { id: 'c-idioms-time', title: 'Idioms con TIME', explanationEs: 'Frases hechas muy comunes con time: in no time, kill time, run out of time y take your time.', level: 'B2', difficulty: 3, items: ['in no time', 'kill time', 'run out of time', 'take your time'] },
  { id: 'c-synonyms-big', title: 'Sinónimos de IMPORTANT (B2)', explanationEs: 'Elevan tu registro en B2: crucial, vital, essential y significant.', level: 'B2', difficulty: 2, items: ['crucial', 'vital', 'essential', 'significant'] },
  { id: 'c-synonyms-say', title: 'Maneras de mirar', explanationEs: 'Matices distintos de look: glance, stare, peek y glare.', level: 'B2', difficulty: 4, items: ['glance', 'stare', 'peek', 'glare'] },
  { id: 'c-uk-vs-us', title: 'Palabras típicas de UK', explanationEs: 'Términos británicos frente al inglés de EE. UU.: queue, lorry, pavement y flat.', level: 'B1', difficulty: 1, items: ['queue', 'lorry', 'pavement', 'flat'] },
  { id: 'c-prefix-un', title: 'Adjetivos con prefijo UN-', explanationEs: 'Su antónimo se forma con un-: unfair, unlikely, unreliable y unavoidable.', level: 'B1', difficulty: 3, items: ['unfair', 'unlikely', 'unreliable', 'unavoidable'] },
  { id: 'c-prefix-in', title: 'Adjetivos con prefijo IM-/IR-', explanationEs: 'Antónimos irregulares: impatient, irregular, irresponsible y impossible.', level: 'B1', difficulty: 3, items: ['impatient', 'irregular', 'irresponsible', 'impossible'] },
  { id: 'c-cooking', title: 'Cocina y texturas', explanationEs: 'Adjetivos muy usados para comida: stale, spicy, tender y sour.', level: 'B2', difficulty: 2, items: ['stale', 'spicy', 'tender', 'sour'] },
  { id: 'c-tech', title: 'Tecnología cotidiana', explanationEs: 'Términos frecuentes de uso digital: outage, backup, glitch y bandwidth.', level: 'B2', difficulty: 2, items: ['outage', 'backup', 'glitch', 'bandwidth'] }
];

export function buildConnectionsPuzzle(
  rng: () => number,
  levelFilter: CefrFilter
): ConnectionsGroup[] {
  const pool =
    levelFilter === 'all'
      ? CONNECTIONS_GROUPS
      : CONNECTIONS_GROUPS.filter((g) => g.level === levelFilter);
  const effectivePool = pool.length >= 4 ? pool : CONNECTIONS_GROUPS;

  const shuffled = seededShuffle(effectivePool, rng);
  const selected: ConnectionsGroup[] = [];
  const usedItems = new Set<string>();

  for (const group of shuffled) {
    if (selected.length >= 4) break;
    const normalized = group.items.map((item) => item.trim().toLowerCase());
    if (normalized.some((item) => usedItems.has(item))) continue;
    normalized.forEach((item) => usedItems.add(item));
    selected.push(group);
  }

  // Fallback si por algún filtro no bastara
  if (selected.length < 4) {
    for (const group of seededShuffle(CONNECTIONS_GROUPS, rng)) {
      if (selected.length >= 4) break;
      if (selected.some((g) => g.id === group.id)) continue;
      const normalized = group.items.map((item) => item.trim().toLowerCase());
      if (normalized.some((item) => usedItems.has(item))) continue;
      normalized.forEach((item) => usedItems.add(item));
      selected.push(group);
    }
  }

  return selected.sort((a, b) => a.difficulty - b.difficulty);
}

// ============================================================================
// 3. PHRASAL FLASH — 60 frases B1–B2
// ============================================================================
export const PHRASAL_FLASH_ITEMS: QuickQuestion[] = [
  { id: 'pf-1', level: 'B1', prompt: 'They had to ___ the football match because of the storm.', cueEs: 'cancelar', options: ['call off', 'call in', 'put up', 'take off'], answer: 'call off', explanationEs: 'Call off = cancelar un evento o reunión. OFF suele indicar cancelación o desconexión.', tag: 'OFF' },
  { id: 'pf-2', level: 'B1', prompt: 'Stop ___ the dentist appointment and book it today.', cueEs: 'posponer / aplazar', options: ['putting off', 'taking off', 'giving up', 'calling off'], answer: 'putting off', explanationEs: 'Put off = posponer algo para más tarde (y detrás lleva -ing o sustantivo).', tag: 'OFF' },
  { id: 'pf-3', level: 'B1', prompt: 'We need to ___ how much the repair will cost.', cueEs: 'averiguar / descubrir', options: ['find out', 'give out', 'leave out', 'run out'], answer: 'find out', explanationEs: 'Find out = enterarse o descubrir información nueva.', tag: 'OUT' },
  { id: 'pf-4', level: 'B1', prompt: 'My car ___ on the motorway on Sunday night.', cueEs: 'averiarse', options: ['broke down', 'turned down', 'cut down', 'let down'], answer: 'broke down', explanationEs: 'Break down = averiarse (coche/máquina) o venirse abajo emocionalmente.', tag: 'DOWN' },
  { id: 'pf-5', level: 'B1', prompt: 'We have ___ milk. Can you grab some on your way home?', cueEs: 'quedarse sin', options: ['run out of', 'put up with', 'get rid of', 'look forward to'], answer: 'run out of', explanationEs: 'Run out of = agotarse por completo algo.', tag: 'OUT' },
  { id: 'pf-6', level: 'B1', prompt: 'I am really ___ seeing you in London next week.', cueEs: 'tener muchas ganas de', options: ['looking forward to', 'catching up with', 'getting over', 'keeping up with'], answer: 'looking forward to', explanationEs: 'Look forward to + -ING / sustantivo = esperar algo con ilusión.', tag: 'TO' },
  { id: 'pf-7', level: 'B1', prompt: 'He decided to ___ smoking after ten years.', cueEs: 'dejar de / rendirse', options: ['give up', 'give in', 'take up', 'show up'], answer: 'give up', explanationEs: 'Give up = abandonar un hábito o rendirse.', tag: 'UP' },
  { id: 'pf-8', level: 'B1', prompt: 'She recently ___ pottery to relax after work.', cueEs: 'empezar una afición', options: ['took up', 'made up', 'turned up', 'brought up'], answer: 'took up', explanationEs: 'Take up = comenzar un hobby o deporte nuevo.', tag: 'UP' },
  { id: 'pf-9', level: 'B1', prompt: 'Only half the guests ___ at the party.', cueEs: 'aparecer / presentarse', options: ['turned up', 'turned down', 'turned off', 'turned into'], answer: 'turned up', explanationEs: 'Turn up = presentarse en un sitio (o subir el volumen).', tag: 'UP' },
  { id: 'pf-10', level: 'B1', prompt: 'I had to ___ the job offer because the commute was too long.', cueEs: 'rechazar', options: ['turn down', 'turn up', 'break down', 'calm down'], answer: 'turn down', explanationEs: 'Turn down = rechazar una oferta o invitación (también bajar volumen).', tag: 'DOWN' },
  { id: 'pf-11', level: 'B1', prompt: 'You can always ___ Sarah if you need help moving.', cueEs: 'contar con / confiar en', options: ['count on', 'carry on', 'put on', 'hold on'], answer: 'count on', explanationEs: 'Count on / rely on = confiar o depender de alguien.', tag: 'ON' },
  { id: 'pf-12', level: 'B1', prompt: 'Please ___ reading while I answer this phone call.', cueEs: 'continuar', options: ['carry on', 'put on', 'get on', 'try on'], answer: 'carry on', explanationEs: 'Carry on + -ing = seguir haciendo lo mismo sin parar.', tag: 'ON' },
  { id: 'pf-13', level: 'B1', prompt: 'Do you ___ well with your new flatmates?', cueEs: 'llevarse bien', options: ['get on', 'get over', 'get by', 'get out'], answer: 'get on', explanationEs: 'Get on (well) with = llevarse bien (en UK se usa más que get along).', tag: 'ON' },
  { id: 'pf-14', level: 'B1', prompt: 'He ___ the whole story to avoid getting in trouble.', cueEs: 'inventar (excusa)', options: ['made up', 'took up', 'set up', 'gave up'], answer: 'made up', explanationEs: 'Make up = inventarse una excusa o historia (también hacer las paces).', tag: 'UP' },
  { id: 'pf-15', level: 'B1', prompt: 'We ___ very early to beat the airport queues.', cueEs: 'partir de viaje', options: ['set off', 'take off', 'show off', 'drop off'], answer: 'set off', explanationEs: 'Set off = salir hacia un viaje o ruta.', tag: 'OFF' },
  { id: 'pf-16', level: 'B1', prompt: 'Wait a second, let me ___ your address.', cueEs: 'apuntar / escribir', options: ['write down', 'cut down', 'shut down', 'slow down'], answer: 'write down', explanationEs: 'Write down / jot down = anotar algo para no olvidarlo.', tag: 'DOWN' },
  { id: 'pf-17', level: 'B1', prompt: 'The doctor told him to ___ on sugary drinks.', cueEs: 'reducir el consumo', options: ['cut down', 'put down', 'let down', 'fall down'], answer: 'cut down', explanationEs: 'Cut down (on) = reducir cantidad o frecuencia.', tag: 'DOWN' },
  { id: 'pf-18', level: 'B1', prompt: 'I promise I will not ___ you ___.', cueEs: 'decepcionar / dejar tirado', options: ['let / down', 'put / down', 'turn / down', 'bring / down'], answer: 'let / down', explanationEs: 'Let someone down = decepcionar o fallar a alguien.', tag: 'DOWN' },
  { id: 'pf-19', level: 'B1', prompt: 'She finally ___ the flu after two weeks in bed.', cueEs: 'recuperarse de', options: ['got over', 'got on', 'got by', 'got into'], answer: 'got over', explanationEs: 'Get over = superar una enfermedad, susto o ruptura.', tag: 'OVER' },
  { id: 'pf-20', level: 'B1', prompt: 'Could you ___ the kids from school at four?', cueEs: 'recoger en coche', options: ['pick up', 'drop off', 'take up', 'keep up'], answer: 'pick up', explanationEs: 'Pick up = recoger a alguien o aprender algo sobre la marcha.', tag: 'UP' },
  { id: 'pf-21', level: 'B1', prompt: 'Can you ___ me ___ outside the train station?', cueEs: 'dejar en un sitio', options: ['drop / off', 'pick / off', 'set / off', 'take / off'], answer: 'drop / off', explanationEs: 'Drop someone off = acercar en coche y dejar a alguien en un punto.', tag: 'OFF' },
  { id: 'pf-22', level: 'B1', prompt: 'If you do not know that word, ___ it ___ in the app.', cueEs: 'buscar en diccionario', options: ['look / up', 'look / after', 'look / for', 'look / into'], answer: 'look / up', explanationEs: 'Look up = consultar información o una palabra concreta.', tag: 'UP' },
  { id: 'pf-23', level: 'B1', prompt: 'My sister agreed to ___ my cat while I am away.', cueEs: 'cuidar de', options: ['look after', 'look up', 'look out', 'look forward'], answer: 'look after', explanationEs: 'Look after = encargarse de cuidar a alguien o algo.', tag: 'AFTER' },
  { id: 'pf-24', level: 'B1', prompt: 'We need to ___ all these old cables in the drawer.', cueEs: 'deshacerse de', options: ['get rid of', 'run out of', 'come up with', 'catch up with'], answer: 'get rid of', explanationEs: 'Get rid of = tirar, eliminar o quitarse algo de encima.', tag: 'OF' },
  { id: 'pf-25', level: 'B1', prompt: 'Let us meet for a pint and ___ each other.', cueEs: 'ponerse al día', options: ['catch up with', 'put up with', 'keep up with', 'come up with'], answer: 'catch up with', explanationEs: 'Catch up with = ponerse al día con noticias o trabajo atrasado.', tag: 'UP' },
  { id: 'pf-26', level: 'B1', prompt: 'I ___ an old friend on the high street yesterday.', cueEs: 'toparse por casualidad', options: ['ran into', 'ran out of', 'ran over', 'ran away'], answer: 'ran into', explanationEs: 'Run into / bump into = encontrarse a alguien por casualidad.', tag: 'INTO' },
  { id: 'pf-27', level: 'B1', prompt: 'The plane ___ twenty minutes behind schedule.', cueEs: 'despegar', options: ['took off', 'set off', 'went off', 'got off'], answer: 'took off', explanationEs: 'Take off = despegar un avión (o quitarse ropa).', tag: 'OFF' },
  { id: 'pf-28', level: 'B1', prompt: 'My alarm did not ___ this morning, so I overslept.', cueEs: 'sonar', options: ['go off', 'get off', 'put off', 'call off'], answer: 'go off', explanationEs: 'Go off = sonar una alarma, estropearse la comida o explotar.', tag: 'OFF' },
  { id: 'pf-29', level: 'B1', prompt: 'Remember to ___ the lights before locking up.', cueEs: 'apagar', options: ['switch off', 'switch on', 'take off', 'put off'], answer: 'switch off', explanationEs: 'Switch off / turn off = apagar un aparato eléctrico o luz.', tag: 'OFF' },
  { id: 'pf-30', level: 'B1', prompt: 'The business ___ quickly after they opened online.', cueEs: 'tener éxito rápido', options: ['took off', 'broke down', 'went off', 'fell out'], answer: 'took off', explanationEs: 'En sentido figurado, take off también significa despegar en éxito o ventas.', tag: 'OFF' },
  { id: 'pf-31', level: 'B2', prompt: 'I still have not ___ how to use this new printer.', cueEs: 'descifrar / entender', options: ['figured out', 'pointed out', 'carried out', 'ruled out'], answer: 'figured out', explanationEs: 'Figure out / work out = resolver o comprender tras pensar un poco.', tag: 'OUT' },
  { id: 'pf-32', level: 'B2', prompt: 'She ___ a brilliant idea during the workshop.', cueEs: 'ocurrirse una idea', options: ['came up with', 'caught up with', 'put up with', 'ended up with'], answer: 'came up with', explanationEs: 'Come up with = proponer o inventar una idea o solución.', tag: 'UP' },
  { id: 'pf-33', level: 'B2', prompt: 'I cannot ___ the street noise outside my window anymore.', cueEs: 'soportar / aguantar', options: ['put up with', 'keep up with', 'come up with', 'catch up with'], answer: 'put up with', explanationEs: 'Put up with = tolerar algo molesto (equivalente a tolerate).', tag: 'UP' },
  { id: 'pf-34', level: 'B2', prompt: 'Police are ___ the cause of the fire.', cueEs: 'investigar', options: ['looking into', 'looking after', 'looking up', 'looking over'], answer: 'looking into', explanationEs: 'Look into = investigar o examinar un asunto a fondo.', tag: 'INTO' },
  { id: 'pf-35', level: 'B2', prompt: 'The doctors have ___ any serious injury.', cueEs: 'descartar', options: ['ruled out', 'found out', 'carried out', 'worn out'], answer: 'ruled out', explanationEs: 'Rule out = descartar una posibilidad o hipótesis.', tag: 'OUT' },
  { id: 'pf-36', level: 'B2', prompt: 'They ___ a survey of two thousand commuters.', cueEs: 'llevar a cabo', options: ['carried out', 'worked out', 'handed out', 'left out'], answer: 'carried out', explanationEs: 'Carry out = realizar o ejecutar un estudio, test o tarea.', tag: 'OUT' },
  { id: 'pf-37', level: 'B2', prompt: 'All those extra hours finally ___ when she got promoted.', cueEs: 'dar sus frutos', options: ['paid off', 'set off', 'put off', 'called off'], answer: 'paid off', explanationEs: 'Pay off = merecer la pena y dar resultado tras esforzarse.', tag: 'OFF' },
  { id: 'pf-38', level: 'B2', prompt: 'Nobody expected the quiet café to ___ a Michelin bistro.', cueEs: 'convertirse en', options: ['turn into', 'run into', 'look into', 'get into'], answer: 'turn into', explanationEs: 'Turn into = transformarse por completo en otra cosa.', tag: 'INTO' },
  { id: 'pf-39', level: 'B2', prompt: 'Do not ___ politics at the dinner table.', cueEs: 'sacar un tema', options: ['bring up', 'take up', 'set up', 'make up'], answer: 'bring up', explanationEs: 'Bring up = mencionar un tema delicado (también criar hijos).', tag: 'UP' },
  { id: 'pf-40', level: 'B2', prompt: 'We ___ spending the night at the airport hotel.', cueEs: 'acabar / terminar', options: ['ended up', 'turned up', 'showed up', 'held up'], answer: 'ended up', explanationEs: 'End up + -ing = acabar en una situación no planeada.', tag: 'UP' },
  { id: 'pf-41', level: 'B2', prompt: 'Sorry I am late — I was ___ by roadworks.', cueEs: 'retrasado / atascado', options: ['held up', 'kept up', 'set up', 'picked up'], answer: 'held up', explanationEs: 'Be held up = quedar retenido o retrasado por algo externo.', tag: 'UP' },
  { id: 'pf-42', level: 'B2', prompt: 'Walking uphill in this heat has completely ___ me ___.', cueEs: 'agotar por completo', options: ['worn / out', 'worked / out', 'left / out', 'turned / out'], answer: 'worn / out', explanationEs: 'Wear out = dejar exhausto a alguien o desgastar zapatos/ropa.', tag: 'OUT' },
  { id: 'pf-43', level: 'B2', prompt: 'He ___ his mother — they both hate cold mornings.', cueEs: 'salir a / parecerse', options: ['takes after', 'looks after', 'goes after', 'runs after'], answer: 'takes after', explanationEs: 'Take after = parecerse en carácter o físico a un familiar.', tag: 'AFTER' },
  { id: 'pf-44', level: 'B2', prompt: 'Several factories had to ___ staff during the recession.', cueEs: 'despedir (por recorte)', options: ['lay off', 'put off', 'call off', 'drop off'], answer: 'lay off', explanationEs: 'Lay off = despedir trabajadores por falta de trabajo o recortes.', tag: 'OFF' },
  { id: 'pf-45', level: 'B2', prompt: 'She ___ that two slides were missing from the deck.', cueEs: 'señalar / hacer notar', options: ['pointed out', 'figured out', 'carried out', 'handed out'], answer: 'pointed out', explanationEs: 'Point out = señalar un detalle o error concreto.', tag: 'OUT' },
  { id: 'pf-46', level: 'B2', prompt: 'The new firm will ___ three smaller competitors next year.', cueEs: 'tomar el control / absorber', options: ['take over', 'get over', 'go over', 'turn over'], answer: 'take over', explanationEs: 'Take over = asumir el control de una empresa o tarea.', tag: 'OVER' },
  { id: 'pf-47', level: 'B2', prompt: 'Let us ___ the contract carefully before signing.', cueEs: 'repasar / revisar', options: ['go over', 'get over', 'put over', 'run over'], answer: 'go over', explanationEs: 'Go over = revisar paso a paso un documento o lección.', tag: 'OVER' },
  { id: 'pf-48', level: 'B2', prompt: 'Our team is ___ a tough spell right now.', cueEs: 'atravesar una mala racha', options: ['going through', 'getting over', 'putting through', 'seeing through'], answer: 'going through', explanationEs: 'Go through = experimentar o pasar por una situación difícil.', tag: 'THROUGH' },
  { id: 'pf-49', level: 'B2', prompt: 'I tried calling twice, but I could not ___ to reception.', cueEs: 'lograr comunicar', options: ['get through', 'go through', 'put through', 'fall through'], answer: 'get through', explanationEs: 'Get through = conseguir que te cojan el teléfono o superar un examen.', tag: 'THROUGH' },
  { id: 'pf-50', level: 'B2', prompt: 'The deal ___ at the last minute due to funding issues.', cueEs: 'frustrarse / venirse abajo', options: ['fell through', 'went through', 'got through', 'came through'], answer: 'fell through', explanationEs: 'Fall through = cancelarse o fracasar un acuerdo o plan.', tag: 'THROUGH' },
  { id: 'pf-51', level: 'B2', prompt: 'The trip ___ to be much cheaper than expected.', cueEs: 'resultar ser', options: ['turned out', 'worked out', 'found out', 'checked out'], answer: 'turned out', explanationEs: 'Turn out = resultar al final de cierta manera.', tag: 'OUT' },
  { id: 'pf-52', level: 'B2', prompt: 'He struggles to ___ his point without interrupting.', cueEs: 'hacerse entender', options: ['get / across', 'put / off', 'bring / up', 'take / in'], answer: 'get / across', explanationEs: 'Get something across = transmitir una idea con claridad.', tag: 'ACROSS' },
  { id: 'pf-53', level: 'B2', prompt: 'She always ___ her colleagues in tough meetings.', cueEs: 'respaldar / apoyar', options: ['backs up', 'brings up', 'gives up', 'catches up'], answer: 'backs up', explanationEs: 'Back someone up = apoyar a alguien (o hacer copia de seguridad).', tag: 'UP' },
  { id: 'pf-54', level: 'B2', prompt: 'If you ___ studying at this pace, you will hit B2 fast.', cueEs: 'seguir el ritmo', options: ['keep up', 'pick up', 'set up', 'wrap up'], answer: 'keep up', explanationEs: 'Keep up = mantener el ritmo o nivel.', tag: 'UP' },
  { id: 'pf-55', level: 'B2', prompt: 'Let us ___ the call now — we covered every point.', cueEs: 'concluir / rematar', options: ['wrap up', 'put up', 'turn up', 'show up'], answer: 'wrap up', explanationEs: 'Wrap up = dar por terminada una reunión o tarea.', tag: 'UP' },
  { id: 'pf-56', level: 'B2', prompt: 'It took me days to ___ how to navigate the tax site.', cueEs: 'descifrar', options: ['work out', 'point out', 'hand out', 'put out'], answer: 'work out', explanationEs: 'Work out = encontrar solución o descifrar cómo funciona algo.', tag: 'OUT' },
  { id: 'pf-57', level: 'B2', prompt: 'Two best friends ___ over a silly misunderstanding.', cueEs: 'discutir y dejar de hablarse', options: ['fell out', 'left out', 'ruled out', 'stood out'], answer: 'fell out', explanationEs: 'Fall out = enfadarse con alguien cercano.', tag: 'OUT' },
  { id: 'pf-58', level: 'B2', prompt: 'Her portfolio really ___ from the other applicants.', cueEs: 'destacar', options: ['stood out', 'worked out', 'turned out', 'checked out'], answer: 'stood out', explanationEs: 'Stand out = sobresalir notablemente sobre el resto.', tag: 'OUT' },
  { id: 'pf-59', level: 'B2', prompt: 'They ___ a small design studio in Shoreditch.', cueEs: 'montar / fundar', options: ['set up', 'took up', 'kept up', 'made up'], answer: 'set up', explanationEs: 'Set up = montar una empresa, cuenta o equipo.', tag: 'UP' },
  { id: 'pf-60', level: 'B2', prompt: 'I accidentally ___ the main date when drafting the invite.', cueEs: 'dejar fuera / omitir', options: ['left out', 'found out', 'carried out', 'pointed out'], answer: 'left out', explanationEs: 'Leave out = omitir o excluir un detalle o persona.', tag: 'OUT' }
];

// ============================================================================
// 4. TRAMPA O ACIERTO — 52 preguntas B1–B2 (false friends y colocaciones)
// ============================================================================
export const TRAP_CHOICE_ITEMS: QuickQuestion[] = [
  { id: 'tr-1', level: 'B1', prompt: 'People think he is Scottish, but he is ___ from Wales.', cueEs: 'en realidad / de hecho', options: ['actually', 'currently', 'eventually', 'sensibly'], answer: 'actually', explanationEs: 'Actually = en realidad. Para "actualmente" se usa currently o nowadays.', tag: 'False friend' },
  { id: 'tr-2', level: 'B1', prompt: 'She is ___ living in Manchester while finishing her degree.', cueEs: 'actualmente', options: ['currently', 'actually', 'present', 'normally'], answer: 'currently', explanationEs: 'Currently = actualmente / en este momento.', tag: 'False friend' },
  { id: 'tr-3', level: 'B1', prompt: 'Taking an umbrella in April is a very ___ decision.', cueEs: 'sensata / prudente', options: ['sensible', 'sensitive', 'sensory', 'sympathetic'], answer: 'sensible', explanationEs: 'Sensible = sensato. Sensitive = sensible emocional o físicamente.', tag: 'False friend' },
  { id: 'tr-4', level: 'B1', prompt: 'Be careful with your comments; he is quite ___ about his work.', cueEs: 'sensible / susceptible', options: ['sensitive', 'sensible', 'sympathetic', 'sincere'], answer: 'sensitive', explanationEs: 'Sensitive = susceptible o que se hiere fácilmente.', tag: 'False friend' },
  { id: 'tr-5', level: 'B1', prompt: 'Could you ___ me your charger for ten minutes?', cueEs: 'prestar (tú me das)', options: ['lend', 'borrow', 'loaned', 'rent'], answer: 'lend', explanationEs: 'Lend = prestar (dar). Borrow = pedir prestado (recibir).', tag: 'Par confuso' },
  { id: 'tr-6', level: 'B1', prompt: 'Can I ___ your umbrella? It is pouring outside.', cueEs: 'pedir prestado (yo recibo)', options: ['borrow', 'lend', 'let', 'owe'], answer: 'borrow', explanationEs: 'Borrow = tomar prestado algo de otra persona.', tag: 'Par confuso' },
  { id: 'tr-7', level: 'B1', prompt: 'Please ___ me to reply to the landlord tonight.', cueEs: 'recordárselo a alguien', options: ['remind', 'remember', 'recall', 'notice'], answer: 'remind', explanationEs: 'Remind someone to... = recordarle algo a otra persona.', tag: 'Par confuso' },
  { id: 'tr-8', level: 'B1', prompt: 'I need to ___ more money before moving into my own flat.', cueEs: 'ganar trabajando', options: ['earn', 'win', 'gain', 'beat'], answer: 'earn', explanationEs: 'Earn = ganar sueldo trabajando. Win = ganar un premio o partido.', tag: 'Par confuso' },
  { id: 'tr-9', level: 'B1', prompt: 'Keep the ___ in case you want to return the jacket.', cueEs: 'ticket de compra', options: ['receipt', 'recipe', 'prescription', 'ticket'], answer: 'receipt', explanationEs: 'Receipt = recibo/ticket. Recipe = receta de cocina. Prescription = receta médica.', tag: 'Par confuso' },
  { id: 'tr-10', level: 'B1', prompt: 'I bought two novels from a tiny ___ near the river.', cueEs: 'librería (tienda)', options: ['bookshop', 'library', 'office', 'warehouse'], answer: 'bookshop', explanationEs: 'Bookshop = tienda donde compras libros. Library = biblioteca donde los prestan.', tag: 'False friend' },
  { id: 'tr-11', level: 'B1', prompt: 'I felt so ___ when I forgot my boss’s name.', cueEs: 'avergonzado', options: ['embarrassed', 'pregnant', 'awkwardly', 'ashamedly'], answer: 'embarrassed', explanationEs: 'Embarrassed = avergonzado. Pregnant = embarazada.', tag: 'False friend' },
  { id: 'tr-12', level: 'B1', prompt: 'It took two hours, but we ___ found the hidden café.', cueEs: 'al final / finalmente', options: ['eventually', 'possibly', 'actually', 'casually'], answer: 'eventually', explanationEs: 'Eventually = al final (después de esperar). No significa "eventualmente".', tag: 'False friend' },
  { id: 'tr-13', level: 'B1', prompt: 'The manager was very ___ when I explained the family issue.', cueEs: 'comprensivo / empático', options: ['sympathetic', 'friendly', 'nice', 'funny'], answer: 'sympathetic', explanationEs: 'Sympathetic = empático/comprensivo. Para "simpático" usa friendly o nice.', tag: 'False friend' },
  { id: 'tr-14', level: 'B1', prompt: 'Did you ___ to the conference in Leeds last month?', cueEs: 'asistir (estar presente)', options: ['attend', 'assist', 'go up', 'pretend'], answer: 'attend', explanationEs: 'Attend = asistir a un evento. Assist = ayudar.', tag: 'False friend' },
  { id: 'tr-15', level: 'B1', prompt: 'We do not ___ to stay longer than two nights.', cueEs: 'tener la intención de', options: ['intend', 'pretend', 'attend', 'resume'], answer: 'intend', explanationEs: 'Intend = tener intención de. Pretend = fingir.', tag: 'False friend' },
  { id: 'tr-16', level: 'B1', prompt: 'He stopped talking and suddenly ___ he had left his keys inside.', cueEs: 'se dio cuenta (mental)', options: ['realized', 'noticed', 'warned', 'reminded'], answer: 'realized', explanationEs: 'Realize = comprender algo mentalmente. Notice = percibir por los sentidos.', tag: 'Par confuso' },
  { id: 'tr-17', level: 'B1', prompt: 'Hurry up or we will ___ the last train home.', cueEs: 'perder (transporte)', options: ['miss', 'lose', 'waste', 'drop'], answer: 'miss', explanationEs: 'Miss = perder un tren/vuelo/oportunidad. Lose = perder un objeto o partido.', tag: 'Par confuso' },
  { id: 'tr-18', level: 'B1', prompt: 'Someone ___ my bike from outside the gym.', cueEs: 'robar (un objeto)', options: ['stole', 'robbed', 'burglared', 'took off'], answer: 'stole', explanationEs: 'Steal + objeto (my bike). Rob + persona o lugar (the bank).', tag: 'Par confuso' },
  { id: 'tr-19', level: 'B1', prompt: 'We had so much ___ at the pub quiz on Thursday.', cueEs: 'diversión', options: ['fun', 'funny', 'joke', 'laughable'], answer: 'fun', explanationEs: 'Fun = diversión (incontable). Funny = gracioso/raro (adjetivo).', tag: 'Par confuso' },
  { id: 'tr-20', level: 'B1', prompt: 'My friend gave me great ___ about renting in Bristol.', cueEs: 'consejo (incontable)', options: ['advice', 'advise', 'an advice', 'advices'], answer: 'advice', explanationEs: 'Advice es sustantivo incontable. Advise es el verbo (aconsejar).', tag: 'Par confuso' },
  { id: 'tr-21', level: 'B1', prompt: 'We need to ___ a final decision by Friday.', cueEs: 'tomar una decisión', options: ['make', 'do', 'have', 'say'], answer: 'make', explanationEs: 'Colocación fija: make a decision (nunca take/do a decision).', tag: 'MAKE vs DO' },
  { id: 'tr-22', level: 'B1', prompt: 'Could you ___ me a quick favour and close the window?', cueEs: 'hacer un favor', options: ['do', 'make', 'give', 'take'], answer: 'do', explanationEs: 'Colocación fija: do someone a favour.', tag: 'MAKE vs DO' },
  { id: 'tr-23', level: 'B1', prompt: 'You have ___ huge progress since January.', cueEs: 'hacer progreso', options: ['made', 'done', 'had', 'got'], answer: 'made', explanationEs: 'Colocación fija: make progress (siempre con make).', tag: 'MAKE vs DO' },
  { id: 'tr-24', level: 'B1', prompt: 'We ___ some research before buying the used car.', cueEs: 'hacer investigación', options: ['did', 'made', 'took', 'kept'], answer: 'did', explanationEs: 'Colocación fija: do research / do homework / do business.', tag: 'MAKE vs DO' },
  { id: 'tr-25', level: 'B1', prompt: 'Did you ___ your sister that we are arriving at six?', cueEs: 'decirle a alguien', options: ['tell', 'say', 'speak', 'talk'], answer: 'tell', explanationEs: 'Tell lleva persona detrás sin "to" (tell her). Say lleva "to" (say to her).', tag: 'Par confuso' },
  { id: 'tr-26', level: 'B1', prompt: 'The train ___ from Euston to Glasgow takes over four hours.', cueEs: 'trayecto / viaje (A a B)', options: ['journey', 'travel', 'voyage', 'travels'], answer: 'journey', explanationEs: 'Journey = trayecto de ida. Travel es verbo o incontable (no "a travel").', tag: 'Par confuso' },
  { id: 'tr-27', level: 'B1', prompt: 'This little hybrid car is very ___ on petrol.', cueEs: 'económico / eficiente', options: ['economical', 'economic', 'economy', 'cheaply'], answer: 'economical', explanationEs: 'Economical = ahorra dinero/energía. Economic = relativo a la economía del país.', tag: 'Par confuso' },
  { id: 'tr-28', level: 'B1', prompt: 'There is ___ space for everyone if we move the table.', cueEs: 'sitio / espacio libre', options: ['room', 'a room', 'place', 'site'], answer: 'room', explanationEs: 'Room sin artículo = espacio disponible (incontable). A room = una habitación.', tag: 'Par confuso' },
  { id: 'tr-29', level: 'B2', prompt: 'The council decided to ___ parking fees across the centre.', cueEs: 'subir (+ objeto directo)', options: ['raise', 'rise', 'arise', 'rose'], answer: 'raise', explanationEs: 'Raise es transitivo (necesita objeto: prices/fees/your hand). Rise es intransitivo.', tag: 'Par confuso' },
  { id: 'tr-30', level: 'B2', prompt: 'Oil prices continue to ___ after the announcement.', cueEs: 'subir por sí solos', options: ['rise', 'raise', 'lift', 'arouse'], answer: 'rise', explanationEs: 'Rise no lleva objeto directo: prices rise / the sun rises.', tag: 'Par confuso' },
  { id: 'tr-31', level: 'B2', prompt: 'I am afraid the bad weather will ___ our outdoor plans.', cueEs: 'afectar (verbo)', options: ['affect', 'effect', 'efface', 'effort'], answer: 'affect', explanationEs: 'Affect es el verbo (afectar). Effect suele ser el sustantivo (el efecto).', tag: 'Par confuso' },
  { id: 'tr-32', level: 'B2', prompt: 'The new policy had an immediate ___ on sales.', cueEs: 'efecto (sustantivo)', options: ['effect', 'affect', 'impacting', 'resulted'], answer: 'effect', explanationEs: 'Have an effect on = tener un efecto en algo.', tag: 'Par confuso' },
  { id: 'tr-33', level: 'B2', prompt: 'We visited a ___ castle built in the twelfth century.', cueEs: 'histórico (de la historia)', options: ['historical', 'historic', 'history', 'hysteric'], answer: 'historical', explanationEs: 'Historical = perteneciente a la historia. Historic = memorable y decisivo.', tag: 'Par confuso' },
  { id: 'tr-34', level: 'B2', prompt: 'The cotton ___ used in these shirts comes from Portugal.', cueEs: 'tela / tejido', options: ['fabric', 'factory', 'materially', 'clothier'], answer: 'fabric', explanationEs: 'Fabric = tela/tejido. Factory = fábrica.', tag: 'False friend' },
  { id: 'tr-35', level: 'B2', prompt: 'The film had a great ___ but terrible dialogue.', cueEs: 'argumento / trama', options: ['plot', 'argument', 'discussion', 'topic'], answer: 'plot', explanationEs: 'Plot = trama de libro o peli. Argument = discusión o razonamiento.', tag: 'False friend' },
  { id: 'tr-36', level: 'B2', prompt: 'Please keep the files in the blue ___.', cueEs: 'carpeta', options: ['folder', 'carpet', 'rug', 'filebook'], answer: 'folder', explanationEs: 'Folder = carpeta de oficina. Carpet = moqueta o alfombra.', tag: 'False friend' },
  { id: 'tr-37', level: 'B2', prompt: 'After the break, we will ___ our presentation.', cueEs: 'reanudar / retomar', options: ['resume', 'summarize', 'sum up', 'assume'], answer: 'resume', explanationEs: 'Resume = retomar algo pausado. Summarize = resumir.', tag: 'False friend' },
  { id: 'tr-38', level: 'B2', prompt: 'He lied on the sofa all afternoon because he had a fever.', cueEs: 'verbo TUMBARSE (correcto)', options: ['lay', 'lied', 'laid', 'lying'], answer: 'lay', explanationEs: '¡Trampa verbal! Lie (tumbarse) → lay → lain. Lied es el pasado de lie (mentir).', tag: 'Par confuso' },
  { id: 'tr-39', level: 'B2', prompt: 'Please ___ the documents on my desk before leaving.', cueEs: 'colocar / poner algo', options: ['lay', 'lie', 'lain', 'lied'], answer: 'lay', explanationEs: 'Lay es transitivo (poner un objeto sobre una superficie).', tag: 'Par confuso' },
  { id: 'tr-40', level: 'B2', prompt: 'Do not ___ any attention to his sarcastic jokes.', cueEs: 'prestar atención', options: ['pay', 'give', 'take', 'make'], answer: 'pay', explanationEs: 'Colocación fija: pay attention to.', tag: 'Colocación' },
  { id: 'tr-41', level: 'B2', prompt: 'She always ___ her promises, even when it is inconvenient.', cueEs: 'cumplir promesas', options: ['keeps', 'makes', 'holds', 'does'], answer: 'keeps', explanationEs: 'Keep a promise = cumplir una promesa (romperla es break a promise).', tag: 'Colocación' },
  { id: 'tr-42', level: 'B2', prompt: 'We should ___ advantage of the cheap off-peak fares.', cueEs: 'aprovechar', options: ['take', 'make', 'do', 'gain'], answer: 'take', explanationEs: 'Colocación fija: take advantage of.', tag: 'Colocación' },
  { id: 'tr-43', level: 'B2', prompt: 'He tried hard to ___ an impression on the interview panel.', cueEs: 'causar buena impresión', options: ['make', 'do', 'give', 'put'], answer: 'make', explanationEs: 'Colocación fija: make a (good/bad) impression.', tag: 'MAKE vs DO' },
  { id: 'tr-44', level: 'B2', prompt: 'Sitting on a laptop all day can ___ serious harm to your back.', cueEs: 'hacer daño', options: ['do', 'make', 'put', 'give'], answer: 'do', explanationEs: 'Colocación fija: do harm / do damage (pero make a mistake).', tag: 'MAKE vs DO' },
  { id: 'tr-45', level: 'B2', prompt: 'I want to ___ a complaint about the cold meal.', cueEs: 'poner una queja', options: ['make', 'do', 'put', 'take'], answer: 'make', explanationEs: 'Colocación fija: make a complaint (no put a complaint).', tag: 'MAKE vs DO' },
  { id: 'tr-46', level: 'B2', prompt: 'Did you ___ notice of what the guide just said?', cueEs: 'hacer caso / fijarse', options: ['take', 'make', 'do', 'pay'], answer: 'take', explanationEs: 'Colocación fija: take notice of (o pay attention to).', tag: 'Colocación' },
  { id: 'tr-47', level: 'B2', prompt: 'Can you ___ an eye on my bag for a minute?', cueEs: 'echar un ojo', options: ['keep', 'put', 'make', 'hold'], answer: 'keep', explanationEs: 'Keep an eye on = vigilar un momento algo o a alguien.', tag: 'Colocación' },
  { id: 'tr-48', level: 'B2', prompt: 'Several fresh problems have ___ since the update.', cueEs: 'surgir (intransitivo)', options: ['arisen', 'raised', 'risen', 'roused'], answer: 'arisen', explanationEs: 'Arise (arose, arisen) = surgir problemas u oportunidades.', tag: 'Par confuso' },
  { id: 'tr-49', level: 'B2', prompt: 'I will not ___ it personally; I know you are stressed.', cueEs: 'tomárselo a pecho', options: ['take', 'make', 'keep', 'do'], answer: 'take', explanationEs: 'Colocación fija: take something personally.', tag: 'Colocación' },
  { id: 'tr-50', level: 'B2', prompt: 'Please ___ it in mind when planning next month’s budget.', cueEs: 'tenerlo en cuenta', options: ['bear', 'carry', 'put', 'take'], answer: 'bear', explanationEs: 'Bear in mind = tener presente / tener en cuenta (también keep in mind).', tag: 'Colocación' },
  { id: 'tr-51', level: 'B2', prompt: 'Regular cycling helped him ___ confidence on busy roads.', cueEs: 'ganar experiencia/confianza', options: ['gain', 'win', 'earn', 'raise'], answer: 'gain', explanationEs: 'Gain = adquirir peso, confianza, experiencia o velocidad.', tag: 'Par confuso' },
  { id: 'tr-52', level: 'B2', prompt: 'Do not forget to ___ a copy of your passport.', cueEs: 'traer aquí / llevar', options: ['bring', 'take off', 'carry out', 'lend'], answer: 'bring', explanationEs: 'Bring = traer hacia donde está el hablante o el destino común.', tag: 'Par confuso' }
];

// ============================================================================
// 5. HUECO EXPRÉS — 60 preguntas Use of English (30 B1 + 30 B2)
// ============================================================================
export const GRAMMAR_SPRINT_ITEMS: QuickQuestion[] = [
  // ---- B1 (30) ----
  { id: 'gr-1', level: 'B1', prompt: 'While I ___ home, it suddenly started pouring.', cueEs: 'acción larga en progreso', options: ['was walking', 'walked', 'have walked', 'am walking'], answer: 'was walking', explanationEs: 'While + Past Continuous para la acción de fondo interrumpida por el Past Simple.', tag: 'Past tenses' },
  { id: 'gr-2', level: 'B1', prompt: 'I ___ in Oxford for three years now.', cueEs: 'acción que empezó en pasado y sigue hoy', options: ['have lived', 'live', 'am living', 'lived'], answer: 'have lived', explanationEs: 'Con "for + duración" hasta hoy se usa Present Perfect, nunca presente simple.', tag: 'Present Perfect' },
  { id: 'gr-3', level: 'B1', prompt: 'Have you finished the report ___?', cueEs: '¿ya?', options: ['yet', 'already', 'still', 'just'], answer: 'yet', explanationEs: 'Yet va al final de preguntas y negativas (already es afirmativa o sorpresa).', tag: 'Yet / Already' },
  { id: 'gr-4', level: 'B1', prompt: 'She ___ still hasn’t answered my message.', cueEs: 'todavía no (énfasis)', options: ['—', 'yet', 'already', 'ago'], answer: '—', explanationEs: 'La frase ya lleva "still" antes de hasn’t; no debes añadir yet ni already.', tag: 'Still / Yet' },
  { id: 'gr-5', level: 'B1', prompt: 'If it ___ tomorrow, we will stay at home.', cueEs: '1.er condicional', options: ['rains', 'will rain', 'rained', 'would rain'], answer: 'rains', explanationEs: 'En la cláusula con IF del primer condicional nunca va will: IF + Present Simple.', tag: '1st Conditional' },
  { id: 'gr-6', level: 'B1', prompt: 'If I ___ more free time, I would learn Japanese.', cueEs: '2.º condicional', options: ['had', 'have', 'would have', 'will have'], answer: 'had', explanationEs: '2.º condicional (hipotético presente): IF + Past Simple, would + infinitivo.', tag: '2nd Conditional' },
  { id: 'gr-7', level: 'B1', prompt: 'We won’t get in ___ we buy tickets in advance.', cueEs: 'a menos que', options: ['unless', 'as long as', 'in case', 'despite'], answer: 'unless', explanationEs: 'Unless equivale a "if not" y lleva el verbo en afirmativo.', tag: 'Condicionales' },
  { id: 'gr-8', level: 'B1', prompt: 'Take a jumper ___ it gets chilly later.', cueEs: 'por si acaso', options: ['in case', 'unless', 'as if', 'whereas'], answer: 'in case', explanationEs: 'In case = por precaución si ocurre algo después.', tag: 'Conectores' },
  { id: 'gr-9', level: 'B1', prompt: 'He avoided ___ directly to the press.', cueEs: 'verbo + gerundio', options: ['speaking', 'to speak', 'speak', 'spoken'], answer: 'speaking', explanationEs: 'Detrás de avoid, enjoy, mind, finish y suggest siempre va -ING.', tag: '-ING vs TO' },
  { id: 'gr-10', level: 'B1', prompt: 'We can’t afford ___ a house in central London.', cueEs: 'verbo + infinitivo con to', options: ['to buy', 'buying', 'buy', 'bought'], answer: 'to buy', explanationEs: 'Afford, manage, refuse y promise siempre van seguidos de TO + infinitivo.', tag: '-ING vs TO' },
  { id: 'gr-11', level: 'B1', prompt: 'That café ___ be a bookshop years ago.', cueEs: 'hábito/estado del pasado', options: ['used to', 'is used to', 'uses to', 'got used to'], answer: 'used to', explanationEs: 'Used to + infinitivo = algo que ocurría en el pasado pero ya no.', tag: 'Used to' },
  { id: 'gr-12', level: 'B1', prompt: 'This bridge ___ in 1894.', cueEs: 'voz pasiva en pasado', options: ['was built', 'built', 'has built', 'is build'], answer: 'was built', explanationEs: 'Pasiva pasada: was/were + participio (built).', tag: 'Passive' },
  { id: 'gr-13', level: 'B1', prompt: '___ the rain, the festival went ahead.', cueEs: 'a pesar de (+ sustantivo)', options: ['Despite', 'Although', 'Even though', 'However'], answer: 'Despite', explanationEs: 'Despite / In spite of van seguidos de sustantivo o -ING (no oración completa).', tag: 'Conectores' },
  { id: 'gr-14', level: 'B1', prompt: '___ it was freezing, we walked across the park.', cueEs: 'aunque (+ sujeto + verbo)', options: ['Although', 'Despite', 'In spite of', 'Because of'], answer: 'Although', explanationEs: 'Although / even though introducen una cláusula con sujeto y verbo.', tag: 'Conectores' },
  { id: 'gr-15', level: 'B1', prompt: 'That is the colleague ___ sister lives in Seville.', cueEs: 'relativo posesivo', options: ['whose', 'who', 'which', 'where'], answer: 'whose', explanationEs: 'Whose = cuyo/a (indica posesión).', tag: 'Relatives' },
  { id: 'gr-16', level: 'B1', prompt: 'He’s really keen ___ cycling in the countryside.', cueEs: 'preposición fija', options: ['on', 'in', 'of', 'at'], answer: 'on', explanationEs: 'Be keen on + sustantivo / -ing = ser muy aficionado a algo.', tag: 'Prepositions' },
  { id: 'gr-17', level: 'B1', prompt: 'She apologized ___ arriving ten minutes late.', cueEs: 'preposición fija', options: ['for', 'of', 'about', 'to'], answer: 'for', explanationEs: 'Apologize for + -ing / sustantivo (pero apologize TO someone).', tag: 'Prepositions' },
  { id: 'gr-18', level: 'B1', prompt: 'It was ___ a good film that we watched it twice.', cueEs: 'tan... que (con sustantivo)', options: ['such', 'so', 'very', 'too'], answer: 'such', explanationEs: 'Such + a/an + adjetivo + sustantivo singular. So solo va con adjetivo/adverbio.', tag: 'So vs Such' },
  { id: 'gr-19', level: 'B1', prompt: 'The queue was ___ long that we left.', cueEs: 'tan... que (solo adjetivo)', options: ['so', 'such', 'too', 'enough'], answer: 'so', explanationEs: 'So + adjetivo/adverbio + that.', tag: 'So vs Such' },
  { id: 'gr-20', level: 'B1', prompt: 'You ___ wear a tie; the office is super casual.', cueEs: 'no hace falta', options: ['don’t have to', 'mustn’t', 'can’t', 'shouldn’t'], answer: 'don’t have to', explanationEs: 'Don’t have to = no es obligatorio. Mustn’t = está prohibido.', tag: 'Modals' },
  { id: 'gr-21', level: 'B1', prompt: 'Wait a moment — I’m good ___ solving tech bugs.', cueEs: 'preposición fija', options: ['at', 'in', 'for', 'on'], answer: 'at', explanationEs: 'Good / bad at + -ing o sustantivo.', tag: 'Prepositions' },
  { id: 'gr-22', level: 'B1', prompt: 'This sofa is much ___ than our old one.', cueEs: 'comparativo largo', options: ['more comfortable', 'comfortabler', 'most comfortable', 'as comfortable'], answer: 'more comfortable', explanationEs: 'Adjetivos largos (3+ sílabas) forman el comparativo con more + adjetivo.', tag: 'Comparatives' },
  { id: 'gr-23', level: 'B1', prompt: 'You haven’t seen my keys, ___?', cueEs: 'question tag', options: ['have you', 'haven’t you', 'did you', 'do you'], answer: 'have you', explanationEs: 'Frase principal negativa → tag afirmativa con el mismo auxiliar (have you?).', tag: 'Question tags' },
  { id: 'gr-24', level: 'B1', prompt: 'She said she ___ call me the next morning.', cueEs: 'estilo indirecto', options: ['would', 'will', 'shall', 'is going'], answer: 'would', explanationEs: 'En estilo indirecto en pasado, will cambia a would.', tag: 'Reported speech' },
  { id: 'gr-25', level: 'B1', prompt: 'By the time we got there, the train ___.', cueEs: 'pasado anterior a otro pasado', options: ['had left', 'left', 'has left', 'was leaving'], answer: 'had left', explanationEs: 'Past Perfect (had + participio) para lo ocurrido antes de otro momento pasado.', tag: 'Past Perfect' },
  { id: 'gr-26', level: 'B1', prompt: 'I’ll pay for lunch as soon as my salary ___ in.', cueEs: 'cláusula temporal futura', options: ['comes', 'will come', 'came', 'would come'], answer: 'comes', explanationEs: 'Tras when, as soon as, until y before con idea futura se usa Present Simple.', tag: 'Time clauses' },
  { id: 'gr-27', level: 'B1', prompt: 'How ___ time do we have before boarding?', cueEs: 'sustantivo incontable', options: ['much', 'many', 'few', 'a lot'], answer: 'much', explanationEs: 'Time (tiempo) es incontable → how much.', tag: 'Quantifiers' },
  { id: 'gr-28', level: 'B1', prompt: 'We have very ___ eggs left, only two.', cueEs: 'pocos (contable)', options: ['few', 'little', 'much', 'less'], answer: 'few', explanationEs: 'Few se usa con contables plurales (eggs); little con incontables.', tag: 'Quantifiers' },
  { id: 'gr-29', level: 'B1', prompt: 'He works ___ a nurse at a clinic in Bath.', cueEs: 'profesión / función real', options: ['as', 'like', 'such as', 'for'], answer: 'as', explanationEs: 'As + profesión indica el rol real. Like sirve solo para comparar.', tag: 'As vs Like' },
  { id: 'gr-30', level: 'B1', prompt: 'I have never been ___ Scotland before.', cueEs: 'experiencia de viaje', options: ['to', 'in', 'at', 'into'], answer: 'to', explanationEs: 'Con Present Perfect de experiencia se usa "been to" (nunca been in).', tag: 'Prepositions' },

  // ---- B2 (30) ----
  { id: 'gr-31', level: 'B2', prompt: 'If she ___ earlier, she wouldn’t have missed the flight.', cueEs: '3.er condicional', options: ['had left', 'left', 'would leave', 'has left'], answer: 'had left', explanationEs: '3.er condicional: IF + Past Perfect (had left), would have + participio.', tag: '3rd Conditional' },
  { id: 'gr-32', level: 'B2', prompt: 'I’m slowly getting used to ___ on the left.', cueEs: 'acostumbrarse a (+ -ING)', options: ['driving', 'drive', 'drove', 'be driven'], answer: 'driving', explanationEs: 'En "be/get used to", el "to" es preposición y exige -ING o sustantivo.', tag: 'Used to' },
  { id: 'gr-33', level: 'B2', prompt: 'She stopped ___ coffee because it ruined her sleep.', cueEs: 'dejar un hábito', options: ['drinking', 'to drink', 'drink', 'drunk'], answer: 'drinking', explanationEs: 'Stop + -ING = dejar una actividad. Stop + TO = detenerse para hacer otra cosa.', tag: '-ING vs TO' },
  { id: 'gr-34', level: 'B2', prompt: 'We stopped ___ some petrol before the motorway.', cueEs: 'parar con el propósito de', options: ['to get', 'getting', 'get', 'got'], answer: 'to get', explanationEs: 'Stop + TO + infinitivo indica la finalidad de la parada.', tag: '-ING vs TO' },
  { id: 'gr-35', level: 'B2', prompt: 'They can’t ___ home yet; their car is still outside.', cueEs: 'deducción negativa pasada', options: ['have left', 'leave', 'left', 'be left'], answer: 'have left', explanationEs: 'Can’t have + participio = deducción segura de que algo NO pasó.', tag: 'Past modals' },
  { id: 'gr-36', level: 'B2', prompt: 'You ___ told me about the cancellation — I waited an hour!', cueEs: 'reproche / arrepentimiento', options: ['should have', 'must have', 'might have', 'can’t have'], answer: 'should have', explanationEs: 'Should have + participio = debería haberlo hecho (crítica o arrepentimiento).', tag: 'Past modals' },
  { id: 'gr-37', level: 'B2', prompt: 'He looks exhausted; he ___ worked all night.', cueEs: 'deducción afirmativa pasada', options: ['must have', 'should have', 'can’t have', 'would have'], answer: 'must have', explanationEs: 'Must have + participio = deducción muy probable sobre el pasado.', tag: 'Past modals' },
  { id: 'gr-38', level: 'B2', prompt: 'I wish I ___ spoken to him before he moved abroad.', cueEs: 'arrepentimiento pasado', options: ['had', 'have', 'would', 'did'], answer: 'had', explanationEs: 'Wish + Past Perfect (had + participio) expresa arrepentimiento sobre el pasado.', tag: 'Wish / If only' },
  { id: 'gr-39', level: 'B2', prompt: 'It’s high time we ___ a proper backup of these files.', cueEs: 'ya va siendo hora de que...', options: ['made', 'make', 'will make', 'have made'], answer: 'made', explanationEs: 'Después de "It’s (high) time + sujeto" es obligatorio usar Past Simple.', tag: 'Subjunctive / Time' },
  { id: 'gr-40', level: 'B2', prompt: 'I’d rather you ___ anyone about the surprise party.', cueEs: 'preferiría que no...', options: ['didn’t tell', 'don’t tell', 'won’t tell', 'not tell'], answer: 'didn’t tell', explanationEs: 'Would rather + sujeto distinto exige Past Simple para presente/futuro.', tag: 'Would rather' },
  { id: 'gr-41', level: 'B2', prompt: 'We are having our kitchen ___ next week.', cueEs: 'causativo (otra persona lo hace)', options: ['renovated', 'renovate', 'renovating', 'to renovate'], answer: 'renovated', explanationEs: 'Causativo: have/get + objeto + participio pasado (renovated).', tag: 'Causative' },
  { id: 'gr-42', level: 'B2', prompt: 'Not only ___ late, but he also forgot the laptop.', cueEs: 'inversión enfática', options: ['did he arrive', 'he arrived', 'arrived he', 'he did arrive'], answer: 'did he arrive', explanationEs: 'Not only al principio obliga a invertir auxiliar + sujeto (did he arrive).', tag: 'Inversion' },
  { id: 'gr-43', level: 'B2', prompt: 'Rarely ___ such a clear explanation of the rules.', cueEs: 'inversión con adverbio negativo', options: ['have I heard', 'I have heard', 'I heard', 'did I heard'], answer: 'have I heard', explanationEs: 'Rarely / Seldom / Never al inicio invierten auxiliar + sujeto.', tag: 'Inversion' },
  { id: 'gr-44', level: 'B2', prompt: 'He was accused ___ leaking confidential notes.', cueEs: 'preposición fija', options: ['of', 'for', 'with', 'about'], answer: 'of', explanationEs: 'Accuse someone OF + -ing / sustantivo.', tag: 'Prepositions' },
  { id: 'gr-45', level: 'B2', prompt: 'They insisted ___ paying for the entire dinner.', cueEs: 'preposición fija', options: ['on', 'in', 'to', 'for'], answer: 'on', explanationEs: 'Insist on + -ing / sustantivo.', tag: 'Prepositions' },
  { id: 'gr-46', level: 'B2', prompt: 'The manager denied ___ anything about the delay.', cueEs: 'verbo de reporte + -ING', options: ['knowing', 'to know', 'know', 'knew'], answer: 'knowing', explanationEs: 'Deny, admit, suggest y regret admiten gerundio detrás.', tag: 'Reporting verbs' },
  { id: 'gr-47', level: 'B2', prompt: 'She refused ___ the unfair contract.', cueEs: 'verbo de reporte + TO', options: ['to sign', 'signing', 'sign', 'signed'], answer: 'to sign', explanationEs: 'Refuse, agree, offer y promise van seguidos de TO + infinitivo.', tag: 'Reporting verbs' },
  { id: 'gr-48', level: 'B2', prompt: 'By next December, I ___ at this company for five years.', cueEs: 'Future Perfect', options: ['will have worked', 'will work', 'am working', 'have worked'], answer: 'will have worked', explanationEs: 'Con "By + fecha futura" se usa Future Perfect (will have + participio).', tag: 'Future Perfect' },
  { id: 'gr-49', level: 'B2', prompt: 'Had I known about the strike, I ___ from home.', cueEs: 'inversión condicional', options: ['would have worked', 'will work', 'worked', 'had worked'], answer: 'would have worked', explanationEs: 'Had I known = If I had known (3.er condicional formal con inversión).', tag: 'Inversion' },
  { id: 'gr-50', level: 'B2', prompt: 'If I hadn’t lost my passport, I ___ in Lisbon right now.', cueEs: 'condicional mixto', options: ['would be', 'would have been', 'am', 'had been'], answer: 'would be', explanationEs: 'Mixto: causa en el pasado (hadn’t lost) + consecuencia hoy (would be).', tag: 'Mixed Conditional' },
  { id: 'gr-51', level: 'B2', prompt: 'Despite ___ tired, she finished the presentation.', cueEs: 'despite + gerundio', options: ['being', 'she was', 'to be', 'be'], answer: 'being', explanationEs: 'Despite acepta -ING directamente cuando el sujeto es el mismo.', tag: 'Conectores' },
  { id: 'gr-52', level: 'B2', prompt: 'He is believed ___ the country yesterday.', cueEs: 'pasiva impersonal pasada', options: ['to have left', 'to leave', 'leaving', 'having left'], answer: 'to have left', explanationEs: 'Para un hecho pasado en pasiva impersonal: be believed + to have + participio.', tag: 'Passive' },
  { id: 'gr-53', level: 'B2', prompt: 'This route is ___ slower than taking the Underground.', cueEs: 'modificador de comparativo', options: ['slightly', 'very', 'too', 'completely'], answer: 'slightly', explanationEs: 'Con comparativos se usa slightly / far / much, nunca very.', tag: 'Comparatives' },
  { id: 'gr-54', level: 'B2', prompt: 'The harder you practise, the ___ you speak.', cueEs: 'doble comparativo', options: ['more fluently', 'most fluently', 'fluently', 'very fluently'], answer: 'more fluently', explanationEs: 'Estructura paralela: the + comparativo ..., the + comparativo ...', tag: 'Comparatives' },
  { id: 'gr-55', level: 'B2', prompt: 'She succeeded ___ convincing the whole board.', cueEs: 'preposición fija', options: ['in', 'on', 'at', 'to'], answer: 'in', explanationEs: 'Succeed in + -ing = tener éxito haciendo algo.', tag: 'Prepositions' },
  { id: 'gr-56', level: 'B2', prompt: '___ from the rain, it was a brilliant weekend.', cueEs: 'aparte de', options: ['Apart', 'Except', 'Besides', 'Unless'], answer: 'Apart', explanationEs: 'Apart from = aparte de / salvo (except no se usa así al inicio con from).', tag: 'Conectores' },
  { id: 'gr-57', level: 'B2', prompt: 'I regret ___ you that your application was unsuccessful.', cueEs: 'lamento comunicarle (formal)', options: ['to inform', 'informing', 'inform', 'informed'], answer: 'to inform', explanationEs: 'Regret + TO + infinitivo = lamentar dar una mala noticia ahora.', tag: '-ING vs TO' },
  { id: 'gr-58', level: 'B2', prompt: 'He regrets ___ that expensive gym contract last year.', cueEs: 'arrepentirse de algo ya hecho', options: ['signing', 'to sign', 'sign', 'signed'], answer: 'signing', explanationEs: 'Regret + -ING = arrepentirse de una acción pasada.', tag: '-ING vs TO' },
  { id: 'gr-59', level: 'B2', prompt: 'She talks ___ she owned the whole company.', cueEs: 'como si (+ pasado irreal)', options: ['as if', 'even if', 'unless', 'whereas'], answer: 'as if', explanationEs: 'As if / as though + Past Simple para expresar comparación irreal.', tag: 'Conectores' },
  { id: 'gr-60', level: 'B2', prompt: 'Little ___ that the meeting had been moved forward.', cueEs: 'inversión enfática', options: ['did they know', 'they knew', 'knew they', 'they did know'], answer: 'did they know', explanationEs: 'Little al comienzo con valor negativo exige inversión (did they know).', tag: 'Inversion' }
];
