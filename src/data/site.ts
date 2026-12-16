// Datos del negocio. El nombre, la dirección y el teléfono (NAP) son idénticos a los de su ficha de Google:
// si cambian allí, se cambian aquí y en ningún otro sitio.
export const SITE = {
  url: 'https://gurefisioa.com',
  nombre: 'Gure Fisioa',
  nombreGoogle: 'Gure Fisioa Fisioterapia y Osteopatia BASAURI',
  telefono: '607 35 17 24',
  telefonoHref: 'tel:+34607351724',
  telefonoIntl: '+34607351724',
  whatsapp: '34607351724',
  email: 'info@gurefisioa.com',
  calle: 'Uribarri Kalea, 6, bajo',
  cp: '48970',
  localidad: 'Basauri',
  provincia: 'Bizkaia',
  barrio: 'Arizgoiti',
  referencia: 'junto al ambulatorio Basauri-Ariz',
  geo: { lat: 43.2382525, lng: -2.886279 },
  mapa: 'https://www.google.com/maps/place/Gure+Fisioa+Fisioterapia+y+Osteopatia+BASAURI/@43.2382525,-2.886279,17z/data=!4m6!3m5!1s0xd4e4f86f66e4c23:0x40b5ba781cd39263!8m2!3d43.2382525!4d-2.886279',
  resenas: 'https://www.google.com/maps/place/Gure+Fisioa+Fisioterapia+y+Osteopatia+BASAURI/@43.2382525,-2.886279,17z/data=!4m8!3m7!1s0xd4e4f86f66e4c23:0x40b5ba781cd39263!8m2!3d43.2382525!4d-2.886279!9m1!1b1',
  instagram: 'https://www.instagram.com/gurefisioa/',
  facebook: 'https://www.facebook.com/p/Gure-Fisioa-100063714416212/',
  // App de cita online: mientras sea null no se muestra.
  appCita: null as string | null,
  horario: [{ dias: 'Lunes a viernes', horas: '9:00 a 21:00' }, { dias: 'Sábado y domingo', horas: 'Cerrado' }],
  horarioSchema: { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '09:00', cierra: '21:00' },
  // Nota de Google a 30 sep 2026: 360 de cinco estrellas y 15 de cuatro. Actualizar a mano o conectar un widget.
  google: { nota: '5,0', total: 375, fecha: 'septiembre de 2026' },
  // Aviso legal actual de gurefisioa.com
  titular: 'GURE FISIOA',
  nif: '45662439X',
  // Zonas de fisioterapia a domicilio
  zonas: ['Basauri', 'Etxebarri', 'Galdakao', 'Arrigorriaga'],
};

export const waLink = (texto = 'Hola, quería pedir cita en Gure Fisioa.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;

export const NAV = [
  { href: '/fisioterapia/', label: 'Tratamientos' },
  { href: '/que-tratamos/', label: 'Qué tratamos' },
  { href: '/equipo/', label: 'Equipo' },
  { href: '/opiniones/', label: 'Opiniones' },
];
