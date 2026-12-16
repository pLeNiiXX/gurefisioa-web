// Sprite con el logotipo y el dibujo de las manos, servido una vez y cacheado por el navegador.
// Se genera desde src/data/manos.json (herramientas/manos.py), así que solo hay una fuente.
import datos from '../data/manos.json';

export function GET() {
  const { logo, manos } = datos;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg"><defs><path id="logo" fill-rule="evenodd" d="${logo.d}"/><path id="manos" fill-rule="evenodd" d="${manos.silueta}"/></defs></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
