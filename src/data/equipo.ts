import type { ImageMetadata } from 'astro';
import asier from '../assets/equipo/asier.jpg';
import patxi from '../assets/equipo/patxi.jpg';
import june from '../assets/equipo/june.jpg';
import aitor from '../assets/equipo/aitor.jpg';
import jaime from '../assets/equipo/jaime.jpg';
import annie from '../assets/equipo/annie.jpg';
import guillermo from '../assets/equipo/guillermo.jpg';
import laura from '../assets/equipo/laura.jpg';

export interface Persona {
  id: string;
  nombre: string;
  apellidos: string;
  apodo?: string;
  rol: string;
  /** schema.org jobTitle */
  jobTitle: string;
  foto: ImageMetadata;
  /** Una línea para la tarjeta de la portada */
  linea: string;
  /** Su historia, contada a partir de lo que escribieron en «Conócenos» */
  historia: string[];
  /** Una frase suya, literal */
  cita?: string;
  formacion?: string[];
  /** Qué hace en la clínica: enlaces a sus páginas */
  trata?: { href: string; label: string }[];
  /** Número de colegiado (opcional) */
  colegiado?: string;
}

export const EQUIPO: Persona[] = [
  {
    id: 'asier',
    nombre: 'Asier',
    apellidos: 'Gutiérrez',
    apodo: 'Guti',
    rol: 'Fisioterapeuta y cofundador',
    jobTitle: 'Fisioterapeuta',
    foto: asier,
    linea: 'Una lesión de pubis a los 14 y los libros de anatomía de su aita. Así empezó todo.',
    historia: [
      'Se lesionó el pubis a los 14 años jugando al fútbol y, mientras se recuperaba, empezó a preguntarse qué le pasaba y cómo se curaba. En casa había libros de fisiología y anatomía: su aita se estaba sacando el título de técnico deportivo. Asier los leía y los copiaba con dibujos y colores.',
      'Se matriculó en la Universidad Europea de Madrid en 2002 y se graduó en 2006. Desde entonces no ha dejado de trabajar ni de formarse. Es la persona que más nombran nuestros pacientes en Google, casi siempre por lo mismo: que te explica lo que tienes y está contigo toda la sesión.',
    ],
    cita: 'Me gusta el contacto con la gente, curar sus lesiones y cuidar de ellas.',
    formacion: ['Fisioterapia, Universidad Europea de Madrid (promoción de 2006)'],
    trata: [
      { href: '/fisioterapia/', label: 'Terapia manual y RPG' },
      { href: '/osteopatia/', label: 'Osteopatía' },
    ],
  },
  {
    id: 'patxi',
    nombre: 'Patxi',
    apellidos: 'Vergara',
    rol: 'Fisioterapeuta',
    jobTitle: 'Fisioterapeuta',
    foto: patxi,
    linea: 'Ama enfermera, aita médico rehabilitador y más de veinte años de fisio.',
    historia: [
      'Lleva la rehabilitación en la sangre: su ama era enfermera y su aita, médico rehabilitador. Todavía recuerda cuando un señor les paró por Bilbao para darle las gracias a su aita por haberle ayudado a volver a caminar.',
      'De pequeño aprovechaba que su ama tenía cervicales para intentar aliviarla. Hoy, con más de veinte años de profesión, cree en las raíces de la fisioterapia: el ejercicio, tratar la causa, escuchar, observar y un paciente que participa.',
    ],
    cita: 'Cientos de veces escuché en casa: «Trata a los demás como quisieras que te trataran a ti».',
    trata: [
      { href: '/que-tratamos/tendinitis/', label: 'Rodilla y tendinopatías' },
      { href: '/que-tratamos/dolor-de-espalda/', label: 'Espalda' },
    ],
  },
  {
    id: 'june',
    nombre: 'June',
    apellidos: 'Ibáñez Elorduy',
    rol: 'Fisioterapeuta · suelo pélvico',
    jobTitle: 'Fisioterapeuta especializada en suelo pélvico',
    foto: june,
    linea: 'Suelo pélvico: poco conocido y muy importante para quien lo necesita.',
    historia: [
      'Empezó la carrera en 2018 y en ella confirmó lo que ya intuía: que la fisioterapia no es solo tratar lesiones, sino acompañar a las personas para que ganen autonomía y calidad de vida.',
      'Ha estado ligada al deporte desde siempre, así que el fisio formaba parte de su entorno desde muy pequeña. Hoy está especializada en suelo pélvico y sigue formándose en él.',
    ],
    cita: 'Esa cercanía con el paciente es una de las cosas que más valoro de esta profesión.',
    trata: [{ href: '/suelo-pelvico/', label: 'Suelo pélvico' }],
  },
  {
    id: 'aitor',
    nombre: 'Aitor',
    apellidos: 'Uría Allende',
    rol: 'Fisioterapeuta',
    jobTitle: 'Fisioterapeuta',
    foto: aitor,
    linea: 'Creció viendo trabajar a un osteópata en las escuelas de ballet de su madre.',
    historia: [
      'Su madre dirigía dos escuelas de ballet en las que colaboraba un osteópata, y verle trabajar le despertó la curiosidad por cómo funciona y se recupera el cuerpo.',
      'Practica kickboxing y gimnasio, y ha pasado por el fútbol, el tenis, el voleibol y el surf. Esa trayectoria le ha enseñado de primera mano lo que importan la prevención y una buena rehabilitación.',
    ],
    trata: [
      { href: '/fisioterapia-deportiva/', label: 'Fisioterapia deportiva' },
      { href: '/que-tratamos/dolor-de-espalda/', label: 'Espalda' },
    ],
  },
  {
    id: 'jaime',
    nombre: 'Jaime',
    apellidos: 'González Rodríguez',
    rol: 'Fisioterapeuta · punción seca y domicilio',
    jobTitle: 'Fisioterapeuta',
    foto: jaime,
    linea: 'Dar caña cuando hace falta, aliviar cuando se necesita.',
    historia: [
      'Descubrió la fisioterapia en 1.º de Bachillerato, en una charla de orientación, y encontró ahí lo que buscaba: ciencia, salud y trato con las personas. Se graduó en las Escuelas Universitarias Gimbernat-Cantabria en 2023, con la optativa de deporte.',
      'Al terminar se formó en punción seca. También es quien suele ir a casa de los pacientes que no pueden venir a la clínica.',
    ],
    cita: 'Mi misión: dar caña cuando hace falta, aliviar cuando se necesita y ayudar a que cada persona se mueva y se sienta mejor.',
    formacion: ['Grado en Fisioterapia, EU Gimbernat-Cantabria (2023)', 'Formación en punción seca'],
    trata: [
      { href: '/puncion-seca/', label: 'Punción seca' },
      { href: '/fisioterapia-a-domicilio/', label: 'Fisioterapia a domicilio' },
    ],
  },
  {
    id: 'annie',
    nombre: 'Annie',
    apellidos: 'Pérez Biedermann',
    rol: 'Psicóloga sanitaria y neuropsicóloga',
    jobTitle: 'Psicóloga general sanitaria',
    foto: annie,
    linea: 'Para ella, lo primero de una terapia es el vínculo.',
    historia: [
      'Se llama Ana María, pero desde siempre es Annie. Estudió Psicología en la UPV/EHU (Donostia) con el itinerario clínico, y la neuropsicología la atrapó desde el principio.',
      'Trabaja con un enfoque integrador: combina herramientas de distintos modelos según lo que necesite cada persona. Ansiedad, depresión, duelo, autoestima, TDAH, dificultades de aprendizaje y enfermedades neurodegenerativas.',
    ],
    cita: 'La terapia se construye entre los dos. Intento dar un trato cercano, sin juzgar y respetando tu ritmo.',
    formacion: [
      'Grado en Psicología, UPV/EHU',
      'Máster en Psicología General Sanitaria, Universidad de Deusto',
      'Máster en Neuropsicología Clínica, Universidad de Deusto',
      'Máster en Neurociencias, UPV/EHU',
    ],
    trata: [{ href: '/psicologia/', label: 'Psicología' }],
  },
  {
    id: 'guillermo',
    nombre: 'Guillermo',
    apellidos: 'Kelly',
    rol: 'Entrenador personal',
    jobTitle: 'Entrenador personal',
    foto: guillermo,
    linea: 'Nadador de familia. Entrena para que tu edad sea solo un número.',
    historia: [
      'Su madre fue su entrenadora y su profesora de natación. Es el tercero de cuatro hermanos y casi todos se dedican a entrenar natación. Jugó al fútbol hasta los 14, pero eligió la piscina porque ahí solo dependía de sí mismo.',
      'Socorrista, monitor de natación y de fútbol sala, aquagym, máster de entrenador personal y máster en nutrición deportiva.',
    ],
    cita: 'Recuerda que tu edad solo es un número.',
    formacion: ['Máster de entrenador personal', 'Máster en nutrición deportiva'],
    trata: [{ href: '/entrenamiento-personal/', label: 'Entrenamiento personal' }],
  },
  {
    id: 'laura',
    nombre: 'Laura',
    apellidos: 'Llanes',
    rol: 'Recepción y gestión · cofundadora',
    jobTitle: 'Responsable de recepción y gestión',
    foto: laura,
    linea: 'La primera sonrisa al entrar y la que siempre te encuentra un hueco.',
    historia: [
      'Viene del mundo comercial: pasó 14 años en la suplementación deportiva. Asier le despertó la curiosidad por la salud, hizo un curso de quiromasaje y le sorprendió cómo responde el cuerpo.',
      'Gure Fisioa nació a la vez que su hija y la de Asier. Ella lleva las citas, los recordatorios y el papeleo, y es la segunda persona más nombrada en nuestras reseñas.',
    ],
    cita: 'Nuestro sello es la calidad humana y la empatía por los demás. Bienvenidos a vuestra casa.',
  },
];

export const persona = (id: string) => EQUIPO.find((p) => p.id === id)!;
export const FISIOS = ['asier', 'patxi', 'june', 'aitor', 'jaime'];
