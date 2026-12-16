import type { ImageMetadata } from 'astro';
import type { Resena } from './resenas';
import manosCervical from '../assets/fotos/manos-cervical.jpg';
import annieConsulta from '../assets/fotos/annie-consulta.jpg';
import june from '../assets/equipo/june.jpg';
import jaime from '../assets/equipo/jaime.jpg';
import aitor from '../assets/equipo/aitor.jpg';
import guillermo from '../assets/equipo/guillermo.jpg';
import patxi from '../assets/equipo/patxi.jpg';

// Contenido de salud (YMYL): se explica qué es, para qué se usa, cómo es la sesión y cuándo no conviene.
// Nunca se promete curar. Cada página dice quién trata eso en la clínica.
export interface Faq {
  q: string;
  a: string;
}
export interface Servicio {
  slug: string;
  nombre: string;
  /** Texto corto para menús y enlaces */
  corto: string;
  grupo: 'fisioterapia' | 'mas';
  title: string;
  description: string;
  /** H1 con la keyword principal */
  h1: string;
  /** Titular grande de la cabecera. *palabra* va en cursiva y agua */
  titular: string;
  entradilla: string;
  foto?: ImageMetadata;
  fotoAlt?: string;
  /** Recorte de la foto en la cabecera (object-position) */
  fotoPos?: string;
  queEs: { titulo: string; parrafos: string[] };
  paraQue: { titulo: string; intro?: string; grupos: { titulo: string; items: string[] }[] };
  sesion: { titulo: string; pasos: { t: string; d: string }[] };
  cuidado?: { titulo: string; texto: string; items?: string[] };
  quien: string[];
  quienNota?: string;
  resenas?: Resena['tema'][];
  faqs: Faq[];
  relacionados: string[];
  /** Dolencias que se tratan con esto (enlazado interno) */
  dolencias?: string[];
  /** Nombre de la terapia para schema.org */
  terapia: string;
  terapiaTipo?: 'MedicalTherapy' | 'PhysicalTherapy' | 'PsychologicalTreatment' | 'Service';
}

export const SERVICIOS: Servicio[] = [
  {
    slug: 'osteopatia',
    nombre: 'Osteopatía',
    corto: 'Osteopatía',
    grupo: 'fisioterapia',
    title: 'Osteopatía en Basauri, estructural y craneal | Gure Fisioa',
    description:
      'Osteopatía estructural y craneal en Basauri, dentro de una sesión de fisioterapia de una hora. Espalda, pelvis, cuello, cefaleas y mandíbula. Pide cita.',
    h1: 'Osteopatía en Basauri',
    titular: 'Buscar *el origen*, no solo el punto que duele',
    entradilla:
      'La osteopatía mira el cuerpo como un todo: a veces la lumbar se queja por la cadera y el cuello por la mandíbula. La aplicamos dentro de la sesión de fisioterapia.',
    foto: manosCervical,
    fotoAlt: 'Un fisioterapeuta de Gure Fisioa sujeta con las dos manos la cabeza y el cuello de un paciente tumbado',
    fotoPos: '35% 50%',
    queEs: {
      titulo: 'Qué es y cómo la usamos',
      parrafos: [
        'Es un conjunto de técnicas manuales para valorar y tratar cómo se mueven las articulaciones, los músculos y los tejidos que los rodean. En Gure Fisioa no es una sesión aparte: la usa el fisioterapeuta cuando tu caso la pide, junto con el ejercicio y el resto de técnicas.',
        'Trabajamos con dos enfoques. La osteopatía estructural se centra en la columna, la pelvis y las articulaciones. La craneal, en la cabeza, el cuello y la mandíbula, con técnicas muy suaves.',
      ],
    },
    paraQue: {
      titulo: 'Para qué la usamos',
      grupos: [
        { titulo: 'Espalda y pelvis', items: ['Cervicalgia, dorsalgia y lumbalgia', 'Hernias y protrusiones discales', 'Bloqueos vertebrales y sacroilíacos', 'Rigidez de pelvis y cadera'] },
        { titulo: 'Cabeza y cuello', items: ['Cefalea tensional', 'Mareos de origen cervical', 'Dolor de mandíbula (ATM)', 'Tensión por estrés'] },
        { titulo: 'Lesiones', items: ['Tendones y ligamentos', 'Músculos', 'Recuperación tras una fractura'] },
      ],
    },
    sesion: {
      titulo: 'Cómo es la sesión',
      pasos: [
        { t: 'Hablamos', d: 'Dónde duele, desde cuándo, qué lo empeora y qué has probado. Si traes informes o pruebas, los miramos.' },
        { t: 'Exploramos', d: 'Movilidad, postura y las zonas relacionadas con la que duele, antes de tocar nada.' },
        { t: 'Tratamos', d: 'Técnicas manuales y ejercicio. Te decimos qué vamos a hacer antes de hacerlo.' },
        { t: 'Te lo explicamos', d: 'Qué tienes, por qué creemos que pasa y qué puedes hacer en casa hasta la siguiente cita.' },
      ],
    },
    cuidado: {
      titulo: 'Cuándo no',
      texto:
        'La osteopatía no sustituye al médico. Si el dolor viene con fiebre, pérdida de peso sin motivo, un golpe fuerte reciente, hormigueo que va a más o problemas para controlar la orina, primero médico. Si tienes osteoporosis o tomas anticoagulantes, dínoslo: hay técnicas que no se deben hacer. Y si en la valoración vemos algo que no nos cuadra, te lo decimos y te derivamos.',
    },
    quien: [],
    quienNota: 'La aplica el fisioterapeuta que te trata, cuando tu caso lo pide.',
    resenas: ['osteopatia'],
    faqs: [
      { q: '¿Qué diferencia hay entre un fisioterapeuta y un osteópata?', a: 'En España la fisioterapia es una profesión sanitaria regulada, con grado universitario y colegiación obligatoria. La osteopatía es una formación de posgrado que muchos fisioterapeutas hacen para ampliar su terapia manual. En Gure Fisioa te trata siempre un fisioterapeuta.' },
      { q: '¿Duele?', a: 'Algunas técnicas pueden molestar un momento, pero no deberían doler. Si algo te duele, dilo: siempre hay otra forma de trabajar esa zona.' },
      { q: '¿Cuántas sesiones necesitaré?', a: 'Depende de lo que tengas y de cuánto tiempo lleves con ello. Te damos una idea en la primera sesión y la ajustamos según cómo respondas. No te vamos a citar más veces de las que hacen falta.' },
    ],
    relacionados: ['atm-bruxismo', 'puncion-seca', 'rehabilitacion'],
    dolencias: ['dolor-de-espalda', 'dolor-de-cuello'],
    terapia: 'Osteopatía',
  },
  {
    slug: 'puncion-seca',
    nombre: 'Punción seca',
    corto: 'Punción seca',
    grupo: 'fisioterapia',
    title: 'Punción seca en Basauri: para qué sirve | Gure Fisioa',
    description:
      'Punción seca en Basauri para contracturas, cervicalgias, lumbalgias, epicondilitis y cefaleas tensionales. Qué es, si duele y quién no debe hacerla.',
    h1: 'Punción seca en Basauri',
    titular: 'Una aguja fina, *justo* donde está el nudo',
    entradilla:
      'Para esos puntos del músculo que duelen al apretar y mandan el dolor a otra parte. Es rápida, se combina con el resto de la sesión y no lleva ningún medicamento.',
    foto: jaime,
    fotoAlt: 'Jaime González, fisioterapeuta de Gure Fisioa formado en punción seca, con los brazos cruzados',
    fotoPos: '50% 25%',
    queEs: {
      titulo: 'Qué es',
      parrafos: [
        'Es una técnica de fisioterapia invasiva: se introduce una aguja muy fina, como las de acupuntura, en un punto gatillo, que es una zona tensa del músculo que duele al presionarla y que a menudo provoca dolor en otro sitio. Se llama «seca» porque no se inyecta nada.',
        'Al pinchar el punto, el músculo da un pequeño espasmo y después suele relajarse. Nunca va sola: forma parte de una sesión con terapia manual y ejercicio. El fisioterapeuta decide si tu caso la necesita tras explorarte.',
      ],
    },
    paraQue: {
      titulo: 'Cuándo suele ayudar',
      grupos: [
        { titulo: 'Cuello y cabeza', items: ['Cervicalgias', 'Cefaleas tensionales', 'Contracturas de hombros'] },
        { titulo: 'Brazo', items: ['Epicondilitis (codo de tenista)', 'Epitrocleitis (codo de golfista)'] },
        { titulo: 'Espalda y piernas', items: ['Lumbalgias', 'Dolor crónico de rodilla', 'Esguinces de pie', 'Dolor tras una inmovilización'] },
      ],
    },
    sesion: {
      titulo: 'Cómo es',
      pasos: [
        { t: 'Localizamos', d: 'Exploramos el músculo con las manos hasta encontrar el punto que reproduce tu dolor.' },
        { t: 'Pinchamos', d: 'Aguja estéril de un solo uso. Se nota el pinchazo y un espasmo breve, como un calambre.' },
        { t: 'Soltamos', d: 'Terapia manual y estiramientos sobre la zona para terminar el trabajo.' },
        { t: 'Te avisamos', d: 'Pueden quedar agujetas uno o dos días. Te decimos qué es normal y qué no.' },
      ],
    },
    cuidado: {
      titulo: 'Quién no debe hacerla',
      texto: 'Antes de pinchar te preguntamos por tu salud y te explicamos los riesgos, que son poco frecuentes: hematoma, mareo y, de forma excepcional si se trabaja sobre el tórax, neumotórax. No se hace, o se hace con precauciones, en estos casos:',
      items: ['Miedo intenso a las agujas o desmayos al verlas', 'Anticoagulantes o problemas de coagulación', 'Alergia a los metales', 'Defensas bajas (inmunodepresión)', 'Epilepsia mal controlada', 'Infección o herida en la zona', 'Placas o tornillos en la zona a tratar', 'Embarazo, sobre todo en el primer trimestre', 'Linfedema en la zona a tratar'],
    },
    quien: ['jaime'],
    quienNota: 'Jaime está formado en punción seca. Si te trata otro fisio y lo necesitas, lo coordinamos.',
    faqs: [
      { q: '¿Duele la punción seca?', a: 'Se nota el pinchazo y, sobre todo, el espasmo del músculo, que es como un calambre corto. Después pueden quedar agujetas uno o dos días. Es molesto, pero dura poco.' },
      { q: '¿Es lo mismo que la acupuntura?', a: 'Las agujas se parecen, pero no. La punción seca se basa en la anatomía y se aplica sobre puntos gatillo que se localizan explorando el músculo. La acupuntura parte de la medicina tradicional china.' },
      { q: '¿Se puede hacer guiada con ecógrafo?', a: 'Sí. Tenemos ecógrafo en la clínica y, en zonas delicadas, permite ver la aguja en pantalla mientras se trabaja.' },
    ],
    relacionados: ['fisioterapia-ecoguiada', 'fisioterapia-deportiva', 'osteopatia'],
    dolencias: ['dolor-de-cuello', 'tendinitis'],
    terapia: 'Punción seca',
  },
  {
    slug: 'fisioterapia-deportiva',
    nombre: 'Fisioterapia deportiva',
    corto: 'Deportiva',
    grupo: 'fisioterapia',
    title: 'Fisioterapia deportiva en Basauri | Gure Fisioa',
    description:
      'Fisioterapia deportiva en Basauri: esguinces, roturas de fibras, tendinitis, sobrecargas y vuelta al deporte. Para quien corre, juega o compite. Pide cita.',
    h1: 'Fisioterapia deportiva en Basauri',
    titular: 'Volver a *correr* sin que te dé miedo',
    entradilla:
      'No hace falta ser profesional. Si corres, juegas al fútbol o vas al gimnasio y algo se ha roto, cargado o torcido, te ayudamos a recuperarte y a reducir el riesgo de que vuelva a pasar.',
    foto: aitor,
    fotoAlt: 'Aitor Uría, fisioterapeuta de Gure Fisioa, con el polo de la clínica y los brazos cruzados',
    fotoPos: '50% 25%',
    queEs: {
      titulo: 'Qué hacemos',
      parrafos: [
        'La mayoría de lesiones deportivas no son de élite: son de gente que entrena sin una buena planificación, que sube el ritmo de golpe o que vuelve demasiado pronto. Por eso no nos quedamos en quitar el dolor. Buscamos por qué ha pasado y preparamos la vuelta.',
        'En la sesión combinamos terapia manual, ejercicio terapéutico, vendaje funcional y kinesiotaping. Cuando hace falta, usamos el ecógrafo para ver el músculo o el tendón y seguir cómo cicatriza.',
      ],
    },
    paraQue: {
      titulo: 'Lesiones que vemos a menudo',
      grupos: [
        { titulo: 'Músculo', items: ['Sobrecargas y contracturas', 'Roturas de fibras', 'Contusiones y elongaciones'] },
        { titulo: 'Articulación y ligamento', items: ['Esguince de tobillo', 'Esguinces de rodilla', 'Recuperación tras cirugía de ligamentos'] },
        { titulo: 'Tendón', items: ['Tendinitis y tendinopatías', 'Tendón de Aquiles', 'Codo de tenista'] },
      ],
    },
    sesion: {
      titulo: 'Cómo trabajamos',
      pasos: [
        { t: 'Entender la lesión', d: 'Cómo pasó, qué deporte haces, cuánto entrenas y qué objetivo tienes: una carrera, la temporada o simplemente volver.' },
        { t: 'Tratar', d: 'Terapia manual, ejercicio, vendaje y, si hace falta, punción seca o ecógrafo.' },
        { t: 'Cargar', d: 'Ejercicios que suben de dificultad a medida que mejoras, para que el tejido aguante.' },
        { t: 'Volver', d: 'Pautas para la vuelta al deporte y para prevenir la siguiente. Si quieres, con Guillermo, nuestro entrenador.' },
      ],
    },
    quien: ['aitor', 'asier', 'patxi'],
    quienNota: 'Varios pacientes que preparan competiciones nombran a Asier y a Patxi en sus reseñas.',
    resenas: ['deporte', 'tobillo'],
    faqs: [
      { q: '¿Tengo que dejar de entrenar?', a: 'No siempre. Muchas veces se puede seguir con cambios de carga. Te decimos qué puedes hacer y qué no mientras te recuperas.' },
      { q: '¿Preparáis competiciones?', a: 'Sí. Tenemos pacientes que preparan maratones y competiciones durante todo el año. Trabajamos la prevención y la puesta a punto antes de la prueba.' },
      { q: '¿Cuándo tengo que ir al médico antes que al fisio?', a: 'Si hubo un chasquido fuerte, no puedes apoyar, la zona se deforma o se inflama mucho y rápido, ve primero al médico o a urgencias para descartar una fractura o una rotura completa.' },
    ],
    relacionados: ['puncion-seca', 'fisioterapia-ecoguiada', 'entrenamiento-personal'],
    dolencias: ['esguince-de-tobillo', 'tendinitis'],
    terapia: 'Fisioterapia deportiva',
  },
  {
    slug: 'suelo-pelvico',
    nombre: 'Suelo pélvico',
    corto: 'Suelo pélvico',
    grupo: 'fisioterapia',
    title: 'Fisioterapia de suelo pélvico en Basauri | Gure Fisioa',
    description:
      'Fisioterapia de suelo pélvico en Basauri con June Ibáñez, fisioterapeuta especializada: pérdidas de orina, embarazo, posparto, dolor pélvico y prolapsos.',
    h1: 'Fisioterapia de suelo pélvico en Basauri',
    titular: 'Lo que *no se cuenta* también se trata',
    entradilla:
      'Las pérdidas de orina, el dolor en las relaciones o las molestias después del parto son frecuentes, pero no normales. Hay mucho que hacer, y se habla en confianza.',
    foto: june,
    fotoAlt: 'June Ibáñez, fisioterapeuta de Gure Fisioa especializada en suelo pélvico',
    fotoPos: '50% 25%',
    queEs: {
      titulo: 'Qué es el suelo pélvico',
      parrafos: [
        'Es el conjunto de músculos y tejidos que cierra la pelvis por abajo. Sostiene la vejiga, el útero y el recto, controla la continencia y participa en la sexualidad y en la postura. El embarazo, el parto, la menopausia, el estreñimiento, algunos deportes y la tos crónica pueden debilitarlo o tensarlo de más.',
        'La fisioterapia de suelo pélvico lo valora y lo trata con ejercicio, terapia manual y educación. Es un ámbito todavía poco conocido y muy importante para quien lo necesita. En Gure Fisioa lo lleva June, que está especializada en él.',
      ],
    },
    paraQue: {
      titulo: 'Cuándo consultar',
      grupos: [
        { titulo: 'Embarazo y posparto', items: ['Preparación durante el embarazo', 'Recuperación después del parto', 'Diástasis abdominal'] },
        { titulo: 'Continencia', items: ['Pérdidas de orina al toser, reír o correr', 'Urgencia para orinar', 'Pérdidas de gases'] },
        { titulo: 'Dolor y otros', items: ['Dolor pélvico', 'Dolor en las relaciones sexuales', 'Sensación de peso o prolapso', 'Menopausia'] },
      ],
    },
    sesion: {
      titulo: 'Cómo es la primera consulta',
      pasos: [
        { t: 'Hablar', d: 'Tus síntomas, tus partos si los hay, tus hábitos y lo que te preocupa. Sin prisa y en privado.' },
        { t: 'Valorar', d: 'Una exploración para ver cómo funciona la musculatura. Te explicamos cada paso y solo se hace lo que tú aceptes.' },
        { t: 'Plan', d: 'Ejercicios concretos, pautas de hábitos y, si hace falta, terapia manual.' },
        { t: 'Seguimiento', d: 'Revisamos cómo vas y ajustamos. Los ejercicios se hacen en casa: te los enseñamos bien.' },
      ],
    },
    cuidado: {
      titulo: 'Antes de venir',
      texto: 'Si hay sangrado fuera de lo normal, fiebre o dolor intenso y repentino, consulta primero con tu médico o tu matrona. Si tienes informes de ginecología o urología, tráelos.',
    },
    quien: ['june'],
    resenas: ['equipo'],
    faqs: [
      { q: '¿Es normal tener pérdidas de orina después del parto?', a: 'Es frecuente, pero no es algo con lo que haya que vivir. La fisioterapia de suelo pélvico suele ayudar mucho, incluso años después del parto.' },
      { q: '¿Cuándo puedo empezar después del parto?', a: 'Lo habitual es hacer una valoración a partir de la revisión de la cuarentena, cuando tu matrona o tu ginecóloga te dé el visto bueno.' },
      { q: '¿La exploración es obligatoria?', a: 'No. Te explicamos para qué sirve y tú decides. Hay mucho trabajo que se puede hacer sin ella.' },
      { q: '¿Solo es para mujeres?', a: 'No. Los hombres también pueden tener pérdidas de orina o dolor pélvico, por ejemplo después de una cirugía de próstata.' },
    ],
    relacionados: ['rehabilitacion', 'osteopatia', 'nutricion'],
    terapia: 'Fisioterapia de suelo pélvico',
  },
  {
    slug: 'atm-bruxismo',
    nombre: 'ATM y bruxismo',
    corto: 'ATM y bruxismo',
    grupo: 'fisioterapia',
    title: 'Fisioterapia de ATM y bruxismo en Basauri | Gure Fisioa',
    description:
      'Dolor de mandíbula, chasquidos, bruxismo y dolor de cabeza por la ATM. Fisioterapia en Basauri para la articulación temporomandibular. Pide cita.',
    h1: 'Fisioterapia de ATM y bruxismo en Basauri',
    titular: 'Si te duele al *masticar*, se puede tratar',
    entradilla:
      'Mucha gente vive con dolor de mandíbula, chasquidos o dolor de cabeza sin saber que la fisioterapia puede ayudar. La articulación temporomandibular también se trata.',
    queEs: {
      titulo: 'Qué es la ATM',
      parrafos: [
        'La articulación temporomandibular (ATM) está justo delante de la oreja y une la mandíbula con el cráneo. La usas al hablar, masticar, bostezar y tragar, así que cuando se queja lo notas todo el día.',
        'Su funcionamiento es complejo y está muy ligado al cuello y a la postura. Por eso el tratamiento no se queda en la mandíbula: miramos también las cervicales, la respiración y los hábitos, como apretar los dientes.',
      ],
    },
    paraQue: {
      titulo: 'Señales de que la ATM está implicada',
      grupos: [
        { titulo: 'Mandíbula', items: ['Dolor al abrir la boca o al masticar', 'Te cuesta abrir la boca del todo', 'Chasquidos al abrir o cerrar'] },
        { titulo: 'Bruxismo', items: ['Aprietas o rechinas los dientes', 'Te levantas con la mandíbula cargada', 'Tu dentista te ha visto desgaste'] },
        { titulo: 'Alrededor', items: ['Dolor de cabeza', 'Dolor cervical asociado', 'Pitido en el oído (tinnitus)'] },
      ],
    },
    sesion: {
      titulo: 'Cómo lo tratamos',
      pasos: [
        { t: 'Valorar', d: 'Cómo abres, cómo se mueve la mandíbula, qué suena y qué duele. También el cuello y la postura.' },
        { t: 'Soltar', d: 'Terapia manual de la musculatura de la mandíbula y del cuello.' },
        { t: 'Reeducar', d: 'Ejercicios de movilidad y control de la mandíbula, y pautas para dejar de apretar.' },
        { t: 'Coordinar', d: 'Si llevas férula o te trata un dentista, trabajamos en la misma dirección.' },
      ],
    },
    cuidado: {
      titulo: 'Cuándo ir antes al dentista o al médico',
      texto: 'Si la mandíbula se queda bloqueada y no puedes cerrar la boca, ve a urgencias. Si el dolor es de muelas, hay inflamación en la cara o fiebre, consulta primero con tu dentista. Si el pitido de oído es nuevo, solo en un oído o va con pérdida de audición, antes al médico.',
    },
    quien: [],
    quienNota: 'Lo trata el equipo de fisioterapia con terapia manual y osteopatía craneal.',
    faqs: [
      { q: '¿La fisioterapia sirve para el bruxismo?', a: 'El bruxismo tiene muchas causas y la férula del dentista protege los dientes. La fisioterapia trata el dolor y la tensión de los músculos y te enseña a detectar cuándo aprietas.' },
      { q: '¿Tengo que dejar de usar la férula?', a: 'No. La férula y la fisioterapia se complementan. Si tienes dudas, las comentamos con tu dentista.' },
      { q: '¿El dolor de cabeza puede venir de la mandíbula?', a: 'Sí, a veces. Los músculos que mueven la mandíbula y los del cuello pueden provocar dolor de cabeza tensional. En la valoración lo comprobamos.' },
    ],
    relacionados: ['osteopatia', 'puncion-seca', 'psicologia'],
    dolencias: ['dolor-de-cuello'],
    terapia: 'Fisioterapia de la articulación temporomandibular',
  },
  {
    slug: 'fisioterapia-ecoguiada',
    nombre: 'Fisioterapia con ecógrafo',
    corto: 'Con ecógrafo',
    grupo: 'fisioterapia',
    title: 'Fisioterapia con ecógrafo en Basauri | Gure Fisioa',
    description:
      'Tenemos ecógrafo en la clínica: vemos el músculo, el tendón o el ligamento en pantalla, guiamos las técnicas invasivas y seguimos cómo evoluciona tu lesión.',
    h1: 'Fisioterapia con ecógrafo en Basauri',
    titular: 'Ver lo que *hay debajo* antes de tratarlo',
    entradilla:
      'El ecógrafo nos deja ver en directo el músculo, el tendón o el ligamento que te duele. Así valoramos mejor, trabajamos con más precisión y medimos cómo avanzas.',
    queEs: {
      titulo: 'Para qué lo usamos',
      parrafos: [
        'La ecografía musculoesquelética es una imagen en tiempo real, sin radiación, de los tejidos blandos. En fisioterapia sirve para valorar el estado de una lesión, ver cómo se mueve una estructura y comprobar si la recuperación va por buen camino.',
        'También sirve de guía para técnicas invasivas como la punción seca, porque permite ver la aguja en pantalla. No sustituye a la ecografía diagnóstica que te pide el médico: la completa dentro del tratamiento.',
      ],
    },
    paraQue: {
      titulo: 'Dónde aporta más',
      grupos: [
        { titulo: 'Tendón', items: ['Tendinopatías', 'Tendón de Aquiles, rotuliano y del hombro'] },
        { titulo: 'Músculo y ligamento', items: ['Roturas de fibras', 'Esguinces y ligamentos'] },
        { titulo: 'Seguimiento', items: ['Lesiones deportivas', 'Dolor que no mejora', 'Ver si ya se puede cargar más'] },
      ],
    },
    sesion: {
      titulo: 'Qué aporta en la sesión',
      pasos: [
        { t: 'Valoración', d: 'Vemos la zona en pantalla, la comparamos con el otro lado y te enseñamos lo que vemos.' },
        { t: 'Precisión', d: 'Guiamos la aguja cuando hay punción, para llegar exactamente donde hace falta.' },
        { t: 'Seguimiento', d: 'Repetimos la imagen a lo largo del tratamiento para ver cómo evoluciona.' },
        { t: 'Decisiones', d: 'Con lo que vemos, decidimos cuándo subir la carga o cuándo conviene que te vea el médico.' },
      ],
    },
    quien: [],
    quienNota: 'El ecógrafo está en la clínica, a disposición del equipo de fisioterapia.',
    faqs: [
      { q: '¿Duele la ecografía?', a: 'No. Se pone un poco de gel sobre la piel y se pasa la sonda. No tiene radiación.' },
      { q: '¿Me dais un informe?', a: 'La ecografía en fisioterapia forma parte del tratamiento: te explicamos lo que vemos. El diagnóstico médico por imagen lo hace el médico especialista.' },
      { q: '¿Cuesta más?', a: 'Pregúntanos al pedir cita y te lo decimos.' },
    ],
    relacionados: ['puncion-seca', 'fisioterapia-deportiva', 'rehabilitacion'],
    dolencias: ['tendinitis', 'esguince-de-tobillo'],
    terapia: 'Fisioterapia ecoguiada',
  },
  {
    slug: 'rehabilitacion',
    nombre: 'Rehabilitación',
    corto: 'Rehabilitación',
    grupo: 'fisioterapia',
    title: 'Rehabilitación funcional en Basauri | Gure Fisioa',
    description:
      'Rehabilitación después de una lesión, una operación o una fractura, y fisioterapia para personas mayores en Basauri. Volver a subir escaleras, trabajar o jugar.',
    h1: 'Rehabilitación en Basauri',
    titular: 'Volver a hacer *lo tuyo*',
    entradilla:
      'Subir escaleras, coger a tus nietos, volver al trabajo o al deporte. La rehabilitación funcional entrena justo eso, paso a paso, después de una lesión, una operación o con los años.',
    foto: patxi,
    fotoAlt: 'Patxi Vergara, fisioterapeuta de Gure Fisioa con 21 años de profesión',
    fotoPos: '50% 25%',
    queEs: {
      titulo: 'Qué es la rehabilitación funcional',
      parrafos: [
        'No se queda en quitar el dolor o ganar grados de movimiento. Busca que recuperes las capacidades que necesitas en tu vida: caminar, levantar peso, subir escaleras o hacer un gesto de tu deporte.',
        'Se empieza evaluando fuerza, movilidad, equilibrio y coordinación. Después, los ejercicios imitan las actividades que tienes que recuperar y se hacen más difíciles a medida que mejoras.',
      ],
    },
    paraQue: {
      titulo: 'Para quién',
      grupos: [
        { titulo: 'Después de una operación', items: ['Prótesis de rodilla o cadera', 'Ligamentos', 'Fracturas', 'Hombro'] },
        { titulo: 'Después de una lesión', items: ['Esguinces', 'Roturas musculares', 'Inmovilizaciones con escayola'] },
        { titulo: 'Personas mayores', items: ['Prevenir caídas', 'Equilibrio y fuerza', 'Mantener la autonomía', 'Consejos para adaptar la casa'] },
      ],
    },
    sesion: {
      titulo: 'Cómo avanza',
      pasos: [
        { t: 'Evaluar', d: 'Qué puedes hacer hoy y qué necesitas recuperar. Con los informes de tu médico si los hay.' },
        { t: 'Entrenar la función', d: 'Ejercicios que se parecen a tu día a día: levantarte, caminar, cargar, subir.' },
        { t: 'Progresar', d: 'Subimos la dificultad cuando tu cuerpo está listo, no antes.' },
        { t: 'Prevenir', d: 'Ejercicios de mantenimiento y consejos para no recaer.' },
      ],
    },
    cuidado: {
      titulo: 'Después de una operación',
      texto: 'Sigue siempre las indicaciones de tu cirujano sobre plazos y cargas. Tráenos el informe de alta: adaptamos la rehabilitación a lo que te han hecho.',
    },
    quien: ['patxi', 'asier', 'aitor', 'jaime'],
    quienNota: 'Si no puedes desplazarte, la hacemos en tu casa.',
    resenas: ['domicilio'],
    faqs: [
      { q: '¿Cuándo empiezo después de la operación?', a: 'Cuando tu cirujano lo indique. Muchas veces conviene empezar pronto, con ejercicios suaves. Tráenos el informe y lo planificamos.' },
      { q: '¿Podéis venir a casa?', a: 'Sí. Si te cuesta desplazarte, hacemos la rehabilitación a domicilio en Basauri y alrededores.' },
      { q: '¿Es solo para personas mayores?', a: 'No. Es para cualquiera que tenga que recuperar una función después de una lesión, una operación o una temporada parado.' },
    ],
    relacionados: ['fisioterapia-a-domicilio', 'fisioterapia-deportiva', 'entrenamiento-personal'],
    dolencias: ['esguince-de-tobillo'],
    terapia: 'Rehabilitación funcional',
  },
  {
    slug: 'fisioterapia-a-domicilio',
    nombre: 'Fisioterapia a domicilio',
    corto: 'A domicilio',
    grupo: 'fisioterapia',
    title: 'Fisioterapia a domicilio en Basauri | Gure Fisioa',
    description:
      'Fisioterapia a domicilio en Basauri, Etxebarri, Galdakao y Arrigorriaga. Para personas mayores, después de una operación o si no puedes venir a la clínica.',
    h1: 'Fisioterapia a domicilio en Basauri',
    titular: 'Si no puedes venir, *vamos*',
    entradilla:
      'Después de una operación, con los años o cuando salir de casa cuesta. El mismo trato que en la clínica, en tu salón. También psicología, nutrición y entrenamiento.',
    foto: jaime,
    fotoAlt: 'Jaime González, fisioterapeuta de Gure Fisioa que atiende a domicilio',
    fotoPos: '50% 25%',
    queEs: {
      titulo: 'Cómo funciona',
      parrafos: [
        'Llamas o escribes, nos cuentas qué pasa y buscamos una hora. El fisioterapeuta va a tu casa con lo necesario y la sesión es como en la clínica: valoración, tratamiento y ejercicios que te deja pautados para los días siguientes.',
        'Es muy útil para personas mayores y para quien acaba de salir del hospital, porque además de tratar vemos tu casa: cómo te levantas, por dónde caminas y qué conviene cambiar para evitar una caída.',
      ],
    },
    paraQue: {
      titulo: 'Para quién es',
      grupos: [
        { titulo: 'Personas mayores', items: ['Dolor y rigidez', 'Prevención de caídas', 'Mantener la autonomía'] },
        { titulo: 'Después del hospital', items: ['Operaciones de cadera o rodilla', 'Fracturas', 'Tras un ingreso largo'] },
        { titulo: 'Sin tiempo', items: ['Horarios imposibles', 'Cuidado de hijos o mayores', 'Entrenamiento o nutrición en casa'] },
      ],
    },
    sesion: {
      titulo: 'Qué incluye',
      pasos: [
        { t: 'Valoración en casa', d: 'Cómo te mueves en tu entorno real, no en una camilla.' },
        { t: 'Tratamiento', d: 'Terapia manual, movilizaciones y ejercicio adaptados a lo que tienes.' },
        { t: 'Casa segura', d: 'Consejos para adaptar la casa y ayudas que te pueden facilitar el día.' },
        { t: 'Familia', d: 'Si hay alguien que te cuida, le enseñamos cómo ayudarte sin hacerse daño.' },
      ],
    },
    quien: ['jaime'],
    quienNota: 'Jaime es quien suele ir a domicilio. También podemos llevar psicología, nutrición y entrenamiento.',
    resenas: ['domicilio'],
    faqs: [
      { q: '¿A qué zonas vais?', a: 'Basauri y los pueblos de al lado: Etxebarri, Galdakao y Arrigorriaga. Si estás un poco más lejos, pregúntanos.' },
      { q: '¿Necesito tener camilla?', a: 'No. Nos adaptamos a una cama, un sofá o una silla. Si hace falta material, lo llevamos.' },
      { q: '¿Cuesta lo mismo que en la clínica?', a: 'El domicilio incluye el desplazamiento. Pregúntanos al pedir cita y te decimos el precio.' },
    ],
    relacionados: ['rehabilitacion', 'psicologia', 'nutricion'],
    terapia: 'Fisioterapia a domicilio',
  },
  {
    slug: 'presoterapia',
    nombre: 'Presoterapia',
    corto: 'Presoterapia',
    grupo: 'mas',
    title: 'Presoterapia en Basauri: piernas cansadas | Gure Fisioa',
    description:
      'Presoterapia en Basauri: sesiones de 30 minutos para piernas cansadas, retención de líquidos y recuperación después del deporte. Quién no debe hacerla.',
    h1: 'Presoterapia en Basauri',
    titular: 'Media hora para las *piernas cansadas*',
    entradilla:
      'Unas botas que se inflan y se desinflan por tramos, de abajo arriba, para ayudar a la circulación de retorno. Te tumbas, descansas y muchas personas notan las piernas más ligeras.',
    queEs: {
      titulo: 'Qué es',
      parrafos: [
        'La presoterapia aplica presión de aire sobre las piernas (o el abdomen o los brazos) con unas prendas que tienen varias cámaras. Las cámaras se inflan y se desinflan de forma secuencial, de abajo arriba, y hacen un masaje que favorece el retorno venoso y el drenaje linfático.',
        'Las sesiones duran unos 30 minutos. Lo habitual es hacer una o dos por semana durante varias semanas, y tenemos bonos para ello.',
      ],
    },
    paraQue: {
      titulo: 'Para qué se usa',
      grupos: [
        { titulo: 'Circulación', items: ['Piernas cansadas y pesadas', 'Retención de líquidos', 'Hinchazón al final del día'] },
        { titulo: 'Deporte', items: ['Recuperación después de entrenar', 'Agujetas y fatiga muscular'] },
        { titulo: 'Bienestar', items: ['Un rato de descanso', 'Complemento a otros tratamientos'] },
      ],
    },
    sesion: {
      titulo: 'Cómo es',
      pasos: [
        { t: 'Preguntamos', d: 'Antes de la primera sesión repasamos tu salud: hay casos en los que no se debe hacer.' },
        { t: 'Te colocas', d: 'Tumbado, con las botas puestas. No hace falta quitarse toda la ropa.' },
        { t: 'Descansas', d: 'Unos 30 minutos de compresión y descompresión. Es indoloro.' },
        { t: 'Repites', d: 'Una o dos veces por semana, durante varias semanas, para notar el efecto.' },
      ],
    },
    cuidado: {
      titulo: 'Quién no debe hacerla',
      texto: 'No es para todo el mundo. No se hace si tienes:',
      items: ['Trombosis venosa profunda o flebitis, ahora o recientes', 'Insuficiencia cardiaca, cardiopatías o angina de pecho', 'Hipertensión no controlada', 'Mala circulación arterial en las piernas (arteriopatía)', 'Insuficiencia renal grave', 'Infecciones o heridas en la piel de la zona', 'Una fractura reciente en la zona', 'Un proceso oncológico activo, salvo indicación médica', 'Embarazo: consúltalo antes con tu médico o matrona'],
    },
    quien: [],
    quienNota: 'La supervisa el equipo de la clínica; si tienes dudas sobre tu salud, lo consultamos antes con tu médico.',
    resenas: ['presoterapia'],
    faqs: [
      { q: '¿Cuánto dura una sesión?', a: 'Unos 30 minutos.' },
      { q: '¿Cada cuánto hay que hacerla?', a: 'Una o dos veces por semana durante cuatro semanas o más suele ser lo habitual para notar el efecto. Tenemos bonos.' },
      { q: '¿Sirve para adelgazar?', a: 'No quema grasa. Ayuda con la retención de líquidos y la sensación de pesadez, y por eso las piernas pueden verse y notarse más ligeras.' },
    ],
    relacionados: ['fisioterapia-deportiva', 'nutricion', 'rehabilitacion'],
    terapia: 'Presoterapia',
  },
  {
    slug: 'nutricion',
    nombre: 'Nutrición',
    corto: 'Nutrición',
    grupo: 'mas',
    title: 'Nutricionista en Basauri: digestivo y SIBO | Gure Fisioa',
    description:
      'Nutricionista en Basauri para problemas digestivos, SIBO, intolerancias, nutrición oncológica, TCA, enfermedad renal, disfagia y cirugía bariátrica.',
    h1: 'Nutricionista en Basauri',
    titular: 'Comer bien cuando *comer* es parte del problema',
    entradilla:
      'No hacemos dietas de revista. Acompañamos casos en los que la alimentación importa de verdad: el intestino, un tratamiento oncológico, una operación o la relación con la comida.',
    queEs: {
      titulo: 'Cómo trabajamos',
      parrafos: [
        'Vivir con hinchazón, dolor abdominal, diarrea o estreñimiento no debería considerarse normal. Tampoco pasar un tratamiento oncológico o una cirugía sin saber qué comer. La consulta de nutrición parte de tu diagnóstico médico y de tu vida real.',
        'El objetivo es que aprendas a comer, no que sigas una lista: leer etiquetas, organizar las comidas y entender qué hace cada nutriente. Si hace falta, coordinamos con psicología o fisioterapia dentro de la misma clínica.',
      ],
    },
    paraQue: {
      titulo: 'En qué te podemos ayudar',
      grupos: [
        { titulo: 'Digestivo', items: ['SIBO', 'Acompañamiento durante el tratamiento de Helicobacter pylori', 'Intolerancias y alergias', 'Celiaquía', 'Intestino irritable y enfermedad inflamatoria'] },
        { titulo: 'Enfermedad', items: ['Nutrición oncológica', 'Enfermedad renal y diálisis', 'Disfagia', 'Cirugía bariátrica'] },
        { titulo: 'Hábitos', items: ['Cambio de hábitos', 'Trastornos de la conducta alimentaria, junto con psicología', 'Salud femenina'] },
      ],
    },
    sesion: {
      titulo: 'Cómo es la consulta',
      pasos: [
        { t: 'Historia', d: 'Tu diagnóstico, tus analíticas, tus síntomas y lo que comes de verdad un día cualquiera.' },
        { t: 'Plan', d: 'Pautas concretas y adaptadas, por etapas si hace falta (por ejemplo, después de una cirugía bariátrica).' },
        { t: 'Aprender', d: 'Etiquetas, compras, recetas y cómo comer fuera de casa.' },
        { t: 'Seguimiento', d: 'Revisiones para ajustar según cómo respondas.' },
      ],
    },
    cuidado: {
      titulo: 'Importante',
      texto: 'La consulta de nutrición no sustituye al seguimiento de tu médico. En enfermedades como el cáncer, la enfermedad renal o los TCA, trabajamos siempre en coordinación con el equipo que te trata.',
    },
    quien: [],
    quienNota: 'Consulta de nutrición dentro de la clínica.',
    faqs: [
      { q: '¿Necesito un diagnóstico para venir?', a: 'No es imprescindible, pero si tienes informes o analíticas, tráelos. En casos digestivos, conviene que tu médico haya descartado antes otras causas.' },
      { q: '¿Hacéis dietas para adelgazar?', a: 'Trabajamos el cambio de hábitos, que muchas veces incluye perder peso, pero no con dietas cerradas ni productos milagro.' },
      { q: '¿Se puede hacer a domicilio?', a: 'Pregúntanos al pedir cita y te decimos qué opciones hay para tu caso.' },
    ],
    relacionados: ['psicologia', 'presoterapia', 'entrenamiento-personal'],
    terapia: 'Consulta de nutrición',
  },
  {
    slug: 'psicologia',
    nombre: 'Psicología',
    corto: 'Psicología',
    grupo: 'mas',
    title: 'Psicólogo en Basauri: ansiedad, duelo y pareja | Gure Fisioa',
    description:
      'Psicología en Basauri con Annie Pérez, psicóloga sanitaria y neuropsicóloga: ansiedad, depresión, duelo, autoestima, pareja, terapia infantil y más.',
    h1: 'Psicología en Basauri',
    titular: 'Aquí se va a *tu ritmo*',
    entradilla:
      'A veces pasamos por momentos que no sabemos gestionar. Si dudas si ir al psicólogo, ven y lo hablamos. Cada caso es distinto y aquí se va a tu ritmo.',
    foto: annieConsulta,
    fotoAlt: 'Annie Pérez, psicóloga de Gure Fisioa, trabajando en su mesa de la consulta',
    fotoPos: '60% 40%',
    queEs: {
      titulo: 'Cómo es la terapia',
      parrafos: [
        'En las sesiones exploramos qué está pasando, por qué está pasando y cómo se puede resolver. La terapia se construye entre los dos: Annie trabaja con un enfoque integrador, combinando herramientas de distintos modelos según lo que necesites.',
        'Lo más importante, para ella, es el vínculo y la confianza. Un trato cercano, sin juzgar y respetando tu ritmo. Además de psicóloga sanitaria es neuropsicóloga, así que también valora y trabaja la memoria, la atención y otras capacidades cognitivas.',
      ],
    },
    paraQue: {
      titulo: 'En qué te puede ayudar',
      grupos: [
        { titulo: 'Emociones', items: ['Ansiedad y estrés', 'Depresión', 'Duelo', 'Autoestima', 'Gestión emocional'] },
        { titulo: 'Relaciones', items: ['Terapia de pareja', 'Dificultades para relacionarte', 'Problemas alimenticios'] },
        { titulo: 'Infancia y neuropsicología', items: ['Terapia infantil', 'TDAH y dificultades de aprendizaje', 'Deterioro cognitivo', 'Daño cerebral'] },
      ],
    },
    sesion: {
      titulo: 'Cómo empezamos',
      pasos: [
        { t: 'Primera sesión', d: 'Nos cuentas qué te pasa y qué esperas. Tú decides qué contar y cuándo.' },
        { t: 'Entender', d: 'Exploramos de dónde viene y cómo te afecta en tu día a día.' },
        { t: 'Herramientas', d: 'Estrategias concretas para lo que estás viviendo, adaptadas a ti.' },
        { t: 'Acompañar', d: 'Sesiones de seguimiento hasta que ya no nos necesites.' },
      ],
    },
    cuidado: {
      titulo: 'Si es urgente',
      texto: 'Si tienes pensamientos de hacerte daño, no esperes a una cita: llama al 024 (línea de atención a la conducta suicida, gratuita y 24 horas) o al 112.',
    },
    quien: ['annie'],
    resenas: ['psicologia'],
    faqs: [
      { q: '¿Cómo sé si necesito ir al psicólogo?', a: 'Si algo te está quitando bienestar desde hace tiempo o no sabes cómo gestionarlo, merece la pena consultarlo. En la primera sesión lo vemos juntos.' },
      { q: '¿Atendéis a niños?', a: 'Sí. Miedos, rabietas, dificultades para relacionarse, la separación de los padres o el aprendizaje. Los padres también participáis.' },
      { q: '¿Qué es la neuropsicología?', a: 'Es la rama de la psicología que evalúa y trabaja las capacidades cognitivas, como la memoria, la atención o la planificación. Es útil tras un daño cerebral, con deterioro cognitivo o ante sospecha de TDAH o altas capacidades.' },
      { q: '¿Es confidencial?', a: 'Sí, siempre. Lo que se habla en consulta se queda en consulta, salvo las excepciones que marca la ley para proteger tu vida o la de otras personas.' },
    ],
    relacionados: ['nutricion', 'atm-bruxismo', 'fisioterapia-a-domicilio'],
    terapia: 'Psicoterapia',
    terapiaTipo: 'PsychologicalTreatment',
  },
  {
    slug: 'entrenamiento-personal',
    nombre: 'Entrenamiento personal',
    corto: 'Entrenamiento',
    grupo: 'mas',
    title: 'Entrenador personal en Basauri | Gure Fisioa',
    description:
      'Entrenador personal en Basauri con Guillermo Kelly: entrenamiento individual o en grupo reducido, triatlón, oposiciones, sesiones express y a domicilio.',
    h1: 'Entrenador personal en Basauri',
    titular: 'Cuando el alta *no es el final*',
    entradilla:
      'Terminar la fisioterapia es el principio. Entrenar bien es lo que ayuda a que no te vuelvas a lesionar. Con Guillermo: al aire libre, en tu gimnasio, en casa u online.',
    foto: guillermo,
    fotoAlt: 'Guillermo Kelly, entrenador personal de Gure Fisioa',
    fotoPos: '50% 30%',
    queEs: {
      titulo: 'Cómo entrenamos',
      parrafos: [
        'Si quieres ponerte en forma de manera eficaz y segura, un entrenador personal es la opción más directa. Guillermo diseña entrenamientos adaptados a tu nivel, tu tiempo y tu objetivo, y como trabaja dentro de una clínica de fisioterapia, lo coordina con tu fisio si vienes de una lesión.',
        'Puedes entrenar de forma individual, en grupos reducidos al aire libre u online. También va a tu gimnasio o a tu casa.',
      ],
    },
    paraQue: {
      titulo: 'Qué ofrecemos',
      grupos: [
        { titulo: 'Entrenar', items: ['Entrenamiento personalizado', 'Entrenamiento en sala', 'Sesiones express de 30 minutos'] },
        { titulo: 'Objetivos', items: ['Triatlón', 'Pruebas físicas de oposiciones', 'Volver al deporte tras una lesión'] },
        { titulo: 'Plan', items: ['Planificación de entrenamientos', 'Asesoramiento en suplementación deportiva', 'A domicilio'] },
      ],
    },
    sesion: {
      titulo: 'Cómo empezamos',
      pasos: [
        { t: 'Objetivo', d: 'Qué quieres conseguir, en cuánto tiempo y con qué horario.' },
        { t: 'Punto de partida', d: 'Tu nivel, tus lesiones y lo que te dice tu fisio.' },
        { t: 'Plan', d: 'Un plan por semanas que se ajusta según cómo respondes.' },
        { t: 'Constancia', d: 'Seguimiento y cambios para que no te estanques.' },
      ],
    },
    quien: ['guillermo'],
    faqs: [
      { q: '¿Tengo que estar en forma para empezar?', a: 'No. Se empieza desde donde estás. Nunca es tarde: tu edad solo es un número.' },
      { q: '¿Preparáis las pruebas de oposiciones?', a: 'Sí. Preparamos las pruebas físicas de oposiciones.' },
      { q: '¿Dónde son las sesiones?', a: 'Donde mejor te venga: al aire libre, en tu gimnasio, en casa u online.' },
    ],
    relacionados: ['fisioterapia-deportiva', 'nutricion', 'rehabilitacion'],
    terapia: 'Entrenamiento personal',
    terapiaTipo: 'Service',
  },
];

export const servicio = (slug: string) => SERVICIOS.find((s) => s.slug === slug)!;
