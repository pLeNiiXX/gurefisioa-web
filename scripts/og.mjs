// Genera favicon, iconos, logo para el schema e imágenes para compartir (1200×630) a partir de fotos reales
// y del logo y las manos vectorizados (src/data/manos.json). Uso: node scripts/og.mjs
import sharp from 'sharp';
import fs from 'node:fs';

const D = JSON.parse(fs.readFileSync('src/data/manos.json', 'utf8'));
const L = D.logo;
const M = D.manos;
const TINTA = '#0b1614', AGUA = '#2bb3a0', AGUA_CLARO = '#7fd6c8', BLANCO = '#f4f7f6';
fs.mkdirSync('public/og', { recursive: true });

// favicon: las manos en agua sobre círculo de tinta
const lado = Math.max(M.w, M.h) * 1.36;
const cx = M.w / 2, cy = M.h / 2;
// a tamaño favicon el dibujo se engorda con un trazo del mismo color; en los iconos grandes, casi nada
const icono = (grosor) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${cx - lado / 2} ${cy - lado / 2} ${lado} ${lado}"><circle cx="${cx}" cy="${cy}" r="${lado / 2}" fill="${TINTA}"/><path fill="${AGUA_CLARO}" fill-rule="evenodd" d="${M.silueta}" transform="translate(${cx} ${cy}) scale(1.08) translate(${-cx} ${-cy})" stroke="${AGUA_CLARO}" stroke-width="${grosor}" stroke-linejoin="round"/></svg>`;
fs.writeFileSync('public/favicon.svg', icono(9));
await sharp(Buffer.from(icono(11))).resize(32, 32).png().toFile('public/favicon.png');
const fav = icono(3);
const cuadrado = fav.replace('<circle', `<rect x="${cx - lado / 2}" y="${cy - lado / 2}" width="${lado}" height="${lado}" fill="${TINTA}"/><circle`);
await sharp(Buffer.from(cuadrado)).resize(180, 180).png().toFile('public/apple-touch-icon.png');
for (const s of [192, 512]) await sharp(Buffer.from(cuadrado)).resize(s, s).png().toFile(`public/icon-${s}.png`);

// logo para el schema (Organization.logo): logotipo en tinta sobre blanco
const logoSvg = (color, ancho) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${Math.round((ancho * L.h) / L.w)}" viewBox="0 0 ${L.w} ${L.h}"><path fill="${color}" fill-rule="evenodd" d="${L.d}"/></svg>`;
await sharp({ create: { width: 1200, height: 800, channels: 4, background: BLANCO } })
  .composite([{ input: Buffer.from(logoSvg(TINTA, 900)), gravity: 'center' }])
  .png()
  .toFile('public/og/gure-fisioa-logo.png');

// imágenes para compartir: foto a sangre, velo de tinta y el logotipo en blanco
const manosSvg = (color, ancho) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${Math.round((ancho * M.h) / M.w)}" viewBox="0 0 ${M.w} ${M.h}"><path fill="${color}" fill-rule="evenodd" d="${M.silueta}"/></svg>`;
const og = async (foto, nombre, pos = 'centre') => {
  const base = await sharp(`src/assets/${foto}`).resize(1200, 630, { fit: 'cover', position: pos }).toBuffer();
  const velo = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${TINTA}" stop-opacity=".92"/><stop offset=".55" stop-color="${TINTA}" stop-opacity=".35"/><stop offset="1" stop-color="${TINTA}" stop-opacity=".05"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`;
  await sharp(base)
    .composite([
      { input: Buffer.from(velo) },
      { input: Buffer.from(logoSvg(BLANCO, 360)), left: 72, top: 72 },
      { input: Buffer.from(manosSvg(AGUA_CLARO, 230)), left: 72, top: 630 - 72 - Math.round((230 * M.h) / M.w) },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/og/${nombre}.jpg`);
};
await og('fotos/manos-cervical.jpg', 'gure-fisioa', 'centre');

// retratos para el schema Person (cuadrados)
for (const id of ['asier', 'patxi', 'june', 'aitor', 'jaime', 'annie', 'guillermo', 'laura']) {
  await sharp(`src/assets/equipo/${id}.jpg`).resize(800, 800, { fit: 'cover', position: 'north' }).jpeg({ quality: 80, mozjpeg: true }).toFile(`public/og/equipo-${id}.jpg`);
}
console.log('og listo');
