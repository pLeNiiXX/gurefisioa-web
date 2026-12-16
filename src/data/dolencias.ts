import type { ImageMetadata } from 'astro';
import type { Resena } from './resenas';
import type { Faq } from './servicios';
import ventosas from '../assets/fotos/ventosas.jpg';
import manosCervical from '../assets/fotos/manos-cervical.jpg';
import aitor from '../assets/equipo/aitor.jpg';
import patxi from '../assets/equipo/patxi.jpg';

export interface Dolencia {
  slug: string;
  nombre: string;
  /** Zona del cuerpo, para el índice */
  zona: string;
  title: string;
  description: string;
  h1: string;
  titular: string;
  entradilla: string;
  foto: ImageMetadata;
  fotoAlt: string;
  fotoPos?: string;
  queEs: { titulo: string; parrafos: string[] };
  tipos: { titulo: string; items: { t: string; d: string }[] };
  hacemos: { titulo: string; parrafos: string[]; tecnicas: string[] };
  tu: { titulo: string; items: string[] };
  alarma: { titulo: string; items: string[] };
  quien: string[];
  resenas: Resena['tema'][];
  faqs: Faq[];
  /** Fecha de la última revisión del contenido */
  revisado: string;
}

export const DOLENCIAS: Dolencia[] = [
  {
    slug: 'dolor-de-espalda',
    nombre: 'Dolor de espalda',
    zona: 'Espalda',
    title: 'Lumbalgia y ciática: fisioterapia en Basauri | Gure Fisioa',
    description:
      'Lumbalgia, hernia discal, protrusión y ciática. Qué suele ser, qué hacemos en la consulta, qué puedes hacer tú y cuándo ir antes al médico. Fisio en Basauri.',
    h1: 'Dolor de espalda: lumbalgia, hernia discal y ciática',
    titular: 'La espalda *avisa* antes de gritar',
    entradilla:
      'Es el motivo de consulta que más se repite en nuestras reseñas. Casi siempre tiene tratamiento, y casi siempre mejora antes si entiendes qué te pasa.',
    foto: ventosas,
    fotoAlt: 'Tratamiento con ventosas en la espalda de un paciente en Gure Fisioa',
    fotoPos: '50% 50%',
    queEs: {
      titulo: 'Qué suele ser',
      parrafos: [
        'La mayoría de los dolores de espalda son mecánicos: vienen de músculos, articulaciones y discos que están sobrecargados o irritados, no de una lesión grave. Duelen mucho, y aun así suelen mejorar con el tratamiento adecuado y con movimiento.',
        'Tener una hernia o una protrusión en una resonancia no significa que esa sea la causa de todo. Muchas personas las tienen sin dolor. Por eso valoramos cómo te mueves y qué reproduce tu dolor, no solo la imagen.',
      ],
    },
    tipos: {
      titulo: 'Los más frecuentes',
      items: [
        { t: 'Lumbalgia', d: 'Dolor en la parte baja de la espalda. Puede aparecer de golpe, al agacharte, o poco a poco por postura y carga.' },
        { t: 'Hernia y protrusión discal', d: 'El disco entre dos vértebras se desplaza y puede irritar una raíz nerviosa.' },
        { t: 'Ciática', d: 'Dolor que baja por la nalga y la pierna, a veces con hormigueo, porque el nervio ciático está irritado.' },
        { t: 'Dorsalgia', d: 'Dolor en la zona media de la espalda, entre los omóplatos, muy ligado a la postura y al estrés.' },
      ],
    },
    hacemos: {
      titulo: 'Qué hacemos en consulta',
      parrafos: [
        'Una sesión de una hora con valoración, terapia manual y ejercicio. Según el caso añadimos osteopatía, punción seca o reeducación postural (RPG). Te explicamos qué tienes y te dejamos ejercicios para casa, grabados en tu móvil si te sirve.',
        'La frecuencia se decide por cómo respondes: al principio pueden hacer falta dos sesiones por semana y después espaciarlas.',
      ],
      tecnicas: ['osteopatia', 'puncion-seca', 'rehabilitacion'],
    },
    tu: {
      titulo: 'Qué puedes hacer tú',
      items: [
        'Moverte dentro de lo que el dolor permita. El reposo total en cama suele retrasar la recuperación.',
        'Caminar a ratos cortos varias veces al día.',
        'Calor local si te alivia.',
        'Evitar estar mucho tiempo en la misma postura.',
      ],
    },
    alarma: {
      titulo: 'Ve antes al médico o a urgencias si',
      items: [
        'Pierdes fuerza en una pierna o se te duerme la zona genital.',
        'No controlas la orina o las heces.',
        'Tienes fiebre, has perdido peso sin motivo o has tenido un cáncer.',
        'El dolor empezó después de un golpe o una caída fuerte.',
        'Duele igual o más en reposo y por la noche.',
      ],
    },
    quien: ['asier', 'patxi', 'aitor'],
    resenas: ['espalda'],
    faqs: [
      { q: '¿Se puede tratar una hernia discal con fisioterapia?', a: 'Sí, en la mayoría de los casos el tratamiento de primera elección es conservador: fisioterapia, ejercicio y tiempo. La cirugía se reserva para casos concretos que decide el especialista.' },
      { q: '¿Necesito una resonancia antes de venir?', a: 'No. En la mayoría de los dolores de espalda no hace falta. Si ya la tienes, tráela. Si en la valoración vemos algo que necesita pruebas, te lo decimos.' },
      { q: '¿Cuántas sesiones hacen falta?', a: 'Depende de cuánto tiempo lleves con dolor y de cómo respondas. Un dolor reciente suele mejorar en pocas sesiones; uno de meses necesita más. Te damos una idea en la primera.' },
    ],
    revisado: '2026-09-30',
  },
  {
    slug: 'dolor-de-cuello',
    nombre: 'Dolor de cuello',
    zona: 'Cuello y cabeza',
    title: 'Cervicalgia y dolor de cuello en Basauri | Gure Fisioa',
    description:
      'Cervicalgia, cuello rígido, cefalea tensional y mareos de origen cervical. Qué hacemos en consulta, ejercicios y señales de alarma. Fisioterapia en Basauri.',
    h1: 'Dolor de cuello: cervicalgia y cefalea tensional',
    titular: 'El cuello también da *dolor de cabeza*',
    entradilla:
      'Horas de pantalla, estrés, una mala noche o un tirón. El cuello cargado suele venir acompañado de dolor de cabeza, y los dos se tratan juntos.',
    foto: manosCervical,
    fotoAlt: 'Fisioterapeuta de Gure Fisioa tratando el cuello de un paciente con las manos',
    fotoPos: '35% 50%',
    queEs: {
      titulo: 'Qué suele ser',
      parrafos: [
        'La cervicalgia es dolor en el cuello, a veces con rigidez y dolor que baja hacia los hombros o el brazo. En la mayoría de los casos viene de la musculatura y las articulaciones cervicales, sobrecargadas por la postura, el estrés o un gesto brusco.',
        'Muchas cefaleas tensionales nacen ahí: los músculos del cuello y de la base del cráneo refieren dolor a la cabeza. Si además aprietas los dientes, la mandíbula también entra en juego.',
      ],
    },
    tipos: {
      titulo: 'Lo que vemos a menudo',
      items: [
        { t: 'Cervicalgia', d: 'Dolor y rigidez en el cuello, que empeora con ciertas posturas o movimientos.' },
        { t: 'Cefalea tensional', d: 'Dolor de cabeza como una banda o un casco, que sube desde la nuca.' },
        { t: 'Cervicobraquialgia', d: 'Dolor que baja del cuello al brazo, a veces con hormigueo.' },
        { t: 'Mareo cervical', d: 'Sensación de inestabilidad relacionada con el cuello, una vez descartadas otras causas.' },
      ],
    },
    hacemos: {
      titulo: 'Qué hacemos en consulta',
      parrafos: [
        'Valoramos cómo se mueve tu cuello, tus hombros y tu mandíbula, y buscamos los puntos que reproducen tu dolor. Tratamos con terapia manual, osteopatía estructural y craneal y, si hace falta, punción seca.',
        'Te enseñamos ejercicios cortos para hacer en el trabajo o en casa, y cambios pequeños en la pantalla y la almohada que suelen notarse.',
      ],
      tecnicas: ['osteopatia', 'puncion-seca', 'atm-bruxismo'],
    },
    tu: {
      titulo: 'Qué puedes hacer tú',
      items: [
        'Levantar la pantalla a la altura de los ojos.',
        'Hacer pausas cada hora y mover el cuello suavemente.',
        'Probar calor local en la nuca y los hombros.',
        'No dormir boca abajo si te despiertas con el cuello cargado.',
      ],
    },
    alarma: {
      titulo: 'Ve antes al médico o a urgencias si',
      items: [
        'El dolor de cabeza es brusco y el peor de tu vida.',
        'Tienes fiebre con rigidez de cuello.',
        'Pierdes fuerza en un brazo, o tienes problemas para hablar, ver o tragar.',
        'Has tenido un accidente o un golpe fuerte en la cabeza o el cuello.',
      ],
    },
    quien: ['asier', 'patxi'],
    resenas: ['cuello'],
    faqs: [
      { q: '¿El dolor de cabeza puede venir del cuello?', a: 'Sí. La cefalea tensional y la cervicogénica tienen mucho que ver con la musculatura del cuello, y la fisioterapia suele ayudar. Las migrañas tienen otro origen, aunque el tratamiento del cuello a veces reduce su frecuencia.' },
      { q: '¿Me van a hacer crujir el cuello?', a: 'Solo si está indicado y tú estás de acuerdo. Hay muchas técnicas suaves que no implican manipulación.' },
      { q: '¿Sirve la punción seca para la cervicalgia?', a: 'En muchos casos sí, cuando hay puntos gatillo en el trapecio u otros músculos del cuello. Lo decidimos tras explorarte.' },
    ],
    revisado: '2026-09-30',
  },
  {
    slug: 'esguince-de-tobillo',
    nombre: 'Esguince de tobillo',
    zona: 'Tobillo y pie',
    title: 'Esguince de tobillo: fisioterapia en Basauri | Gure Fisioa',
    description:
      'Esguince de tobillo en Basauri: grados, qué hacer los primeros días, cómo es la recuperación con fisioterapia y cómo evitar que vuelva a pasar.',
    h1: 'Esguince de tobillo: cómo recuperarlo bien',
    titular: 'Que un tobillo torcido *no se quede* flojo',
    entradilla:
      'Es de las lesiones más frecuentes y de las que más se repiten cuando no se recuperan bien. La diferencia está en las semanas después de que deje de doler.',
    foto: aitor,
    fotoAlt: 'Aitor Uría, fisioterapeuta de Gure Fisioa especializado en lesiones deportivas',
    fotoPos: '50% 25%',
    queEs: {
      titulo: 'Qué es un esguince',
      parrafos: [
        'Es una lesión de los ligamentos que sujetan el tobillo, casi siempre los de la parte externa, al torcer el pie hacia dentro. Según cuánto se haya dañado el ligamento se habla de grado I (distensión), II (rotura parcial) o III (rotura completa).',
        'Aunque el dolor pase en unos días, el ligamento y el equilibrio del tobillo tardan más en recuperarse. Si no se trabaja, es fácil volver a torcerlo.',
      ],
    },
    tipos: {
      titulo: 'Grados',
      items: [
        { t: 'Grado I', d: 'Distensión del ligamento. Duele e hincha un poco, pero puedes caminar.' },
        { t: 'Grado II', d: 'Rotura parcial. Más dolor, hinchazón y a veces hematoma. Cuesta apoyar.' },
        { t: 'Grado III', d: 'Rotura completa. No puedes apoyar y el tobillo está inestable. Necesita valoración médica.' },
      ],
    },
    hacemos: {
      titulo: 'Cómo es la recuperación',
      parrafos: [
        'Al principio, controlar el dolor y la hinchazón, con vendaje funcional si hace falta. Después, recuperar el movimiento y la fuerza, y sobre todo la propiocepción: que el tobillo vuelva a saber dónde está.',
        'Terminamos con ejercicios de equilibrio, saltos y cambios de dirección si haces deporte. Con el ecógrafo podemos ver el ligamento y seguir cómo cicatriza.',
      ],
      tecnicas: ['fisioterapia-deportiva', 'fisioterapia-ecoguiada', 'rehabilitacion'],
    },
    tu: {
      titulo: 'Los primeros días',
      items: [
        'Protege el tobillo y apoya lo que el dolor permita.',
        'Hielo envuelto en un paño, unos 15 minutos varias veces al día.',
        'Pierna en alto cuando estés sentado o tumbado.',
        'Empieza a moverlo suavemente en cuanto puedas.',
      ],
    },
    alarma: {
      titulo: 'Ve antes al médico o a urgencias si',
      items: [
        'No puedes dar cuatro pasos apoyando el pie.',
        'Te duele mucho al presionar el hueso del tobillo o del pie.',
        'El tobillo está deformado.',
        'Notas hormigueo o el pie frío.',
      ],
    },
    quien: ['aitor', 'asier', 'patxi'],
    resenas: ['tobillo'],
    faqs: [
      { q: '¿Cuánto tarda en curarse un esguince de tobillo?', a: 'Un grado I puede mejorar en una o dos semanas; un grado II, entre tres y seis; un grado III, más. Pero volver al deporte con garantías suele llevar más tiempo que dejar de sentir dolor.' },
      { q: '¿Tengo que inmovilizarlo?', a: 'La inmovilización completa se reserva para los casos graves. En la mayoría conviene proteger y empezar a mover pronto.' },
      { q: '¿Por qué me tuerzo siempre el mismo tobillo?', a: 'Porque tras el primer esguince el ligamento queda más laxo y el tobillo pierde propiocepción. Se trabaja con ejercicios específicos.' },
    ],
    revisado: '2026-09-30',
  },
  {
    slug: 'tendinitis',
    nombre: 'Tendinitis',
    zona: 'Hombro, codo y rodilla',
    title: 'Tendinitis: fisioterapia en Basauri | Gure Fisioa',
    description:
      'Tendinitis y tendinopatías de hombro, codo de tenista, rodilla y tendón de Aquiles. Qué son, cómo las tratamos con ejercicio, ecógrafo y punción seca.',
    h1: 'Tendinitis y tendinopatías: hombro, codo, rodilla y Aquiles',
    titular: 'El tendón pide *carga*, no reposo',
    entradilla:
      'Duele al empezar, se calienta y se calma, y al día siguiente vuelve. Las tendinopatías son lentas, pero con el ejercicio adecuado mejoran.',
    foto: patxi,
    fotoAlt: 'Patxi Vergara, fisioterapeuta de Gure Fisioa',
    fotoPos: '50% 25%',
    queEs: {
      titulo: 'Qué es una tendinopatía',
      parrafos: [
        'Es una lesión del tendón por sobrecarga: más trabajo del que el tendón puede asumir durante un tiempo. Aunque se sigue llamando «tendinitis», la mayoría no son una inflamación aguda, sino un tendón que ha perdido capacidad.',
        'Por eso el reposo solo alivia un tiempo: al volver a la actividad, vuelve el dolor. Lo que suele funcionar es recuperar la capacidad del tendón con ejercicio dosificado.',
      ],
    },
    tipos: {
      titulo: 'Dónde aparecen más',
      items: [
        { t: 'Hombro', d: 'Tendones del manguito rotador. Duele al levantar el brazo o al dormir sobre ese lado.' },
        { t: 'Codo', d: 'Epicondilitis (codo de tenista) y epitrocleitis (codo de golfista). Duele al coger peso o apretar.' },
        { t: 'Rodilla', d: 'Tendón rotuliano, por debajo de la rótula. Frecuente al saltar, correr o subir escaleras.' },
        { t: 'Aquiles', d: 'Por encima del talón. Muy frecuente en corredores.' },
      ],
    },
    hacemos: {
      titulo: 'Cómo la tratamos',
      parrafos: [
        'La base es el ejercicio: cargas progresivas que el tendón pueda tolerar, ajustadas a tu dolor. Lo acompañamos con terapia manual y, cuando está indicado, punción seca.',
        'El ecógrafo nos deja ver el estado del tendón y seguir cómo responde. Te decimos qué actividades puedes mantener y cuáles conviene reducir un tiempo.',
      ],
      tecnicas: ['fisioterapia-ecoguiada', 'puncion-seca', 'fisioterapia-deportiva'],
    },
    tu: {
      titulo: 'Qué puedes hacer tú',
      items: [
        'No parar del todo: reducir lo que más duele y mantener el resto.',
        'Un dolor de hasta 3 o 4 sobre 10 al hacer ejercicio suele ser aceptable si al día siguiente no va a más.',
        'Ser constante: el tendón tarda semanas en adaptarse.',
      ],
    },
    alarma: {
      titulo: 'Ve antes al médico si',
      items: [
        'Notaste un chasquido y perdiste fuerza de golpe.',
        'La zona está muy roja, caliente y tienes fiebre.',
        'No puedes mover la articulación.',
      ],
    },
    quien: ['patxi', 'asier', 'aitor'],
    resenas: ['hombro', 'rodilla'],
    faqs: [
      { q: '¿Es mejor reposo o ejercicio para una tendinitis?', a: 'En la mayoría de tendinopatías, ejercicio dosificado. El reposo total alivia al principio, pero el tendón pierde todavía más capacidad.' },
      { q: '¿Cuánto tarda en mejorar?', a: 'Suele notarse mejoría en unas semanas, pero una tendinopatía de meses puede necesitar tres meses o más de trabajo constante.' },
      { q: '¿Sirven las infiltraciones?', a: 'Es una decisión médica. Pueden aliviar el dolor a corto plazo, pero no sustituyen al ejercicio. Si te las han propuesto, coméntalo también con nosotros.' },
    ],
    revisado: '2026-09-30',
  },
];

export const dolencia = (slug: string) => DOLENCIAS.find((d) => d.slug === slug)!;
