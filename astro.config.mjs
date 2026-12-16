// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFileSync } from 'node:fs';

import { antiguas, archivos } from './redirecciones.mjs';

// Astro, en estático, solo sabe redirigir con meta refresh (código 200). Para que Google vea 301 de verdad se escribe
// además un _redirects (Netlify, Cloudflare Pages) con las dos variantes de cada URL, con y sin barra final.
// La vista previa de Vercel lo convierte en «redirects» de vercel.json (scripts/vista-previa-vercel.sh).
const redireccionesHost = {
  name: 'redirecciones-host',
  hooks: {
    /** @param {{ dir: URL }} opciones */
    'astro:build:done': ({ dir }) => {
      // En Netlify, una regla no se aplica si ya existe un archivo en esa ruta (aquí, la página de meta refresh que
      // genera Astro): se marca con «!» para forzarla. Cloudflare Pages y Vercel aplican la regla igualmente.
      const forzar = process.env.HOST_REDIRECCIONES === 'netlify' ? '!' : '';
      const reglas = [
        ...Object.entries(antiguas).flatMap(([de, a]) => [`${de} ${a} 301${forzar}`, `${de}/ ${a} 301${forzar}`]),
        ...Object.entries(archivos).flatMap(([de, a]) => (de.endsWith('.xml') ? [`${de} ${a} 301`] : [`${de} ${a} 301`, `${de}/ ${a} 301`])),
      ];
      writeFileSync(new URL('_redirects', dir), reglas.join('\n') + '\n');
    },
  },
};

export default defineConfig({
  site: 'https://gurefisioa.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: { layout: 'constrained' },
  redirects: Object.fromEntries(Object.entries(antiguas).map(([de, a]) => [de, { status: 301, destination: a }])),
  integrations: [
    redireccionesHost,
    sitemap({
      filter: (page) => !/\/(404|conocenos|contacto|servicio-a-domicilio|entrenador-personal-2|sample-pageppppo)(\/|$)/.test(new URL(page).pathname),
    }),
  ],
});
