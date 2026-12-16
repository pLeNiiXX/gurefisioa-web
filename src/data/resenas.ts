// Reseñas públicas de Google (ficha de Gure Fisioa), leídas el 30 sep 2026.
// El texto es literal: solo se recorta con «…» o «[…]» y se corrigen erratas de tecleo (tildes, mayúsculas).
// El nombre va como en Google, con la inicial del apellido.
export interface Resena {
  texto: string;
  autor: string;
  /** Tema, para colocar cada una donde toca */
  tema: 'hora' | 'porque' | 'hueco' | 'equipo' | 'espalda' | 'cuello' | 'rodilla' | 'hombro' | 'tobillo' | 'deporte' | 'domicilio' | 'presoterapia' | 'psicologia' | 'casa' | 'embarazo' | 'osteopatia';
  fisio?: string;
}

export const RESENAS: Resena[] = [
  { tema: 'hora', autor: 'Txema P.', texto: 'Es una hora de masaje continuo sin máquinas. Son fisioterapeutas y se nota.' },
  { tema: 'hora', autor: 'Leire O.', texto: 'Está toda la hora tratando la dolencia de forma manual (además que también usa otras técnicas si lo ve oportuno).', fisio: 'asier' },
  { tema: 'hora', autor: 'Chouette_bleue', texto: 'Yo cumplo religiosamente con mis citas mensuales y son los mejores 60 minutos del mes.' },
  { tema: 'porque', autor: 'Octavio I.', texto: 'Te explica el origen de tus dolores, te sugiere cómo evitarlos, y te arregla enseguida.', fisio: 'asier' },
  { tema: 'porque', autor: 'Miek V.', texto: 'Excelente profesional que explica bien qué hace y el porqué (que es un detalle importante que se agradece).' },
  { tema: 'porque', autor: 'Iván N.', texto: 'Se interesan por lo que te pasa, te preguntan, respondes, escuchan, te explican lo que pasa, te tratan y además te llevas consejos para seguir estando bien.' },
  { tema: 'porque', autor: 'Manuela B.', texto: 'Te manda las sesiones según te ve que necesitas […] no como otros fisios que he visitado y te manda ir más a menudo para cobrar más.', fisio: 'asier' },
  { tema: 'osteopatia', autor: 'DMG', texto: 'Por diferentes dolencias, cada vez que he necesitado la ayuda de un fisioterapeuta u osteópata, no me lo he pensado, y me he puesto en manos de Gure Fisio.' },
  { tema: 'hueco', autor: 'Bea T.', texto: 'Llamé de urgencia a Gure Fisioa y me citaron en la misma mañana.' },
  { tema: 'hueco', autor: 'Juan Miguel P.', texto: 'Laura, que está en recepción, siempre te recibe con una sonrisa […] y siempre te encuentra un hueco acorde a tus necesidades.', fisio: 'laura' },
  { tema: 'hueco', autor: 'Xandra A.', texto: 'La sonrisa de Laura según entras por la puerta, el buen ambiente que se respira y lo bien que sales de allí después de la sesión.', fisio: 'laura' },
  { tema: 'rodilla', autor: 'Marta V.', texto: 'Fui con una dolencia en la rodilla que me impedía subir, bajar escaleras, agacharme e incluso andar desde hacía meses… en prácticamente dos sesiones Patxi me devolvió la confianza.', fisio: 'patxi' },
  { tema: 'hombro', autor: 'Dani H.', texto: 'Llevaba más de un año con un dolor incapacitante en el hombro y hoy ya puedo hacer vida normal.' },
  { tema: 'espalda', autor: 'Alejandro R.', texto: 'He ido con una hernia discal y un dolor muy fuerte con ciática […] Muy satisfecho, me he recuperado del todo.', fisio: 'asier' },
  { tema: 'espalda', autor: 'Borja P.', texto: 'Acudí al centro por dolor en la ciática […] el tratamiento y los ejercicios que me enseñaron a hacer me ayudaron a superarlo en pocas semanas.' },
  { tema: 'espalda', autor: 'Marta D.', texto: 'Llevaba tiempo con dolor lumbar que no mejoraba con nada. Asier, con gran profesionalidad y diferentes técnicas, logró que mejorara.', fisio: 'asier' },
  { tema: 'cuello', autor: 'M. P.', texto: 'Tengo un problema cervical un poco complicado y la verdad, me ha calmado muchísimo.' },
  { tema: 'tobillo', autor: 'Maria R.', texto: 'Tuve un problema por esguince en tobillo y en pocas sesiones me lo solucionaron, que no me ha vuelto a dar ningún problema.' },
  { tema: 'tobillo', autor: 'Marta C.', texto: 'Tuve una lesión en el tobillo que no termina de sanar y con muchos dolores […] estoy viendo verdaderos resultados.', fisio: 'asier' },
  { tema: 'deporte', autor: 'Yeray G.', texto: 'Preparo maratones durante todo el año y sin ellos no sería capaz de lograr mis objetivos.' },
  { tema: 'deporte', autor: 'Ainhoa N.', texto: 'Había ido a otros sitios pero no acertaban […] ha sido ir una vez aquí y genial, he vuelto a correr sin ningún dolor.' },
  { tema: 'domicilio', autor: 'Carolina R.', texto: 'El fisioterapeuta (Jaime) que ha atendido a mi madre en casa ha sido muy profesional, amable y cercano.', fisio: 'jaime' },
  { tema: 'presoterapia', autor: 'Sara F.', texto: 'He cogido en dos ocasiones bonos para presoterapia y, además de disponer de un horario súper amplio, he notado que me ha mejorado mucho la circulación.' },
  { tema: 'psicologia', autor: 'Haizea E.', texto: 'Fui paciente de Annie […] fue un gran apoyo en un momento muy bajo para mí, pero ir con ella definitivamente me dio el empujón que necesitaba.', fisio: 'annie' },
  { tema: 'casa', autor: 'Amaia H.', texto: 'Siempre tienen un hueco para atenderte! Se han convertido en l@s fisios de la familia.' },
  { tema: 'casa', autor: 'Pepi S.', texto: 'Estaba de turismo en Basauri […] Encontramos el centro por Google […] llamé por la mañana y me atendieron por la tarde.', fisio: 'patxi' },
  { tema: 'equipo', autor: 'Maitane I.', texto: 'June es una gran profesional que entiende muchísimo del tema y siempre sabe exactamente cómo tratar cada problema.', fisio: 'june' },
  { tema: 'equipo', autor: 'Ainhoa F.', texto: 'Aitor es un profesional fantástico, muy cuidadoso con mi fibromialgia, haciendo que pierda el miedo al fisio.', fisio: 'aitor' },
  { tema: 'embarazo', autor: 'Idoia S.', texto: 'Ha solucionado muy satisfactoriamente cualquier dolencia que haya tenido, incluso cuando estaba embarazada.', fisio: 'asier' },
];

export const porTema = (...temas: Resena['tema'][]) => RESENAS.filter((r) => temas.includes(r.tema));

/** Nombres que dan los pacientes al contestar «¿quién te trata?» (portada) */
export const NOMBRES = ['Asier', 'Patxi', 'June', 'Aitor', 'Jaime', 'Annie', 'Laura', 'Guti'];
