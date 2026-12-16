// URL de la web actual (WordPress) que cambian de dirección. Se sirven con 301 para no perder su posicionamiento.
// Las que no cambian (/fisioterapia/, /nutricion/, /psicologia/, /presoterapia/ y las legales) conservan la misma URL.
// Las imágenes de /wp-content/uploads/ no se redirigen una a una: si se quiere conservar su tráfico de Google Imágenes,
// basta con dejar esa carpeta en el alojamiento durante unos meses.
export const antiguas = {
  '/conocenos': '/equipo/',
  '/contacto': '/cita/',
  '/servicio-a-domicilio': '/fisioterapia-a-domicilio/',
  '/entrenador-personal-2': '/entrenamiento-personal/',
  '/sample-pageppppo': '/fisioterapia/',
};

// Archivos de WordPress (sin página propia en Astro): solo van en _redirects y .htaccess
export const archivos = {
  '/sitemap_index.xml': '/sitemap-index.xml',
  '/page-sitemap.xml': '/sitemap-index.xml',
  '/wp-sitemap.xml': '/sitemap-index.xml',
  '/feed': '/',
};
