/**
 * Comportamiento común de todas las páginas de Gure Fisioa.
 * 1) Desplazamiento suave (Lenis) sincronizado con GSAP ScrollTrigger.
 * 2) Cabecera: se esconde al bajar y vuelve al subir; panel de tratamientos / menú con el fondo inerte.
 * 3) Titulares que entran palabra a palabra y bloques que aparecen (una sola vez; sin JS todo se ve).
 * 4) El dibujo de las manos se traza al ritmo del scroll.
 * 5) Vídeos: se cargan cuando la página está tranquila y se ven; se pausan fuera de pantalla; botón de pausa.
 * 6) Botones magnéticos, paralaje suave en fotos y contadores.
 * Todo lo que se mueve solo se apaga con «reducir movimiento».
 */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const calma = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finoPuntero = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const raiz = document.documentElement;

export const lenis = calma ? null : new Lenis({ lerp: 0.1, anchors: true, stopInertiaOnNavigate: true });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function cabecera() {
  const el = document.querySelector<HTMLElement>('[data-cabecera]');
  if (!el) return;
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (st) => {
      const y = st.scroll();
      // con el foco dentro (teclado), la cabecera no se esconde
      if (el.contains(document.activeElement)) return el.classList.remove('oculta');
      if (y < 200) el.classList.remove('oculta');
      else if (st.direction === 1) el.classList.add('oculta');
      else el.classList.remove('oculta');
    },
  });
  // quien navega con teclado nunca debe dejar el foco en una cabecera escondida
  el.addEventListener('focusin', () => el.classList.remove('oculta'));
}

function panel() {
  const cab = document.querySelector<HTMLElement>('[data-cabecera]');
  const p = document.querySelector<HTMLElement>('[data-panel]');
  const botones = document.querySelectorAll<HTMLButtonElement>('[data-panel-boton]');
  if (!cab || !p || !botones.length) return;
  const fondo = [document.getElementById('contenido'), document.querySelector<HTMLElement>('footer.pie')].filter(Boolean) as HTMLElement[];
  const movil = window.matchMedia('(max-width: 940px)');
  let origen: HTMLButtonElement | null = null;
  const abierto = () => cab.classList.contains('abierta');
  const cerrar = (devolverFoco = false) => {
    if (!abierto()) return;
    cab.classList.remove('abierta');
    botones.forEach((b) => b.setAttribute('aria-expanded', 'false'));
    p.inert = true;
    fondo.forEach((f) => (f.inert = false));
    lenis?.start();
    if (devolverFoco) origen?.focus();
  };
  const abrir = (b: HTMLButtonElement) => {
    origen = b;
    cab.classList.add('abierta');
    botones.forEach((x) => x.setAttribute('aria-expanded', 'true'));
    p.inert = false;
    // en móvil el panel ocupa la pantalla: lo de detrás no se alcanza con teclado ni lector de pantalla
    if (movil.matches) {
      fondo.forEach((f) => (f.inert = true));
      lenis?.stop();
    }
    // el foco va al primer enlace que se ve (en escritorio la columna de «Inicio» está oculta)
    Array.from(p.querySelectorAll<HTMLElement>('a')).find((a) => a.offsetParent !== null)?.focus({ preventScroll: true });
  };
  botones.forEach((b) => b.addEventListener('click', () => (abierto() ? cerrar() : abrir(b))));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && cerrar(true));
  document.addEventListener('click', (e) => {
    if (abierto() && !cab.contains(e.target as Node)) cerrar();
  });
  movil.addEventListener('change', () => cerrar());
  window.addEventListener('pagehide', () => cerrar());
}

/** Parte un titular en palabras con máscara, conservando <em> y <br>. Los lectores de pantalla leen una copia entera. */
function partir(el: HTMLElement) {
  const copia = document.createElement('span');
  copia.className = 'sr-only';
  copia.textContent = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  while (el.firstChild) visual.appendChild(el.firstChild);
  el.append(copia, visual);
  el = visual;
  let i = 0;
  const envolver = (nodo: Node) => {
    const hijos = Array.from(nodo.childNodes);
    for (const h of hijos) {
      if (h.nodeType === Node.TEXT_NODE) {
        const trozos = (h.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        for (const t of trozos) {
          if (!t) continue;
          if (/^\s+$/.test(t)) {
            frag.appendChild(document.createTextNode(' '));
            continue;
          }
          const m = document.createElement('span');
          m.className = 'pm';
          const p = document.createElement('span');
          p.className = 'p';
          p.style.setProperty('--i', String(i++));
          p.textContent = t;
          m.appendChild(p);
          frag.appendChild(m);
        }
        h.replaceWith(frag);
      } else if (h.nodeType === Node.ELEMENT_NODE && (h as Element).tagName !== 'BR') {
        envolver(h);
      }
    }
  };
  envolver(el);
}

function apariciones() {
  const titulares = document.querySelectorAll<HTMLElement>('[data-palabras]');
  const bloques = document.querySelectorAll<HTMLElement>('[data-revela]');
  if (calma) return;
  titulares.forEach(partir);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('visto');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  [...titulares, ...bloques].forEach((el) => io.observe(el));
}

function manos() {
  document.querySelectorAll<SVGSVGElement>('svg[data-manos]').forEach((svg) => {
    const trazos = Array.from(svg.querySelectorAll<SVGPathElement>('mask path'));
    if (!trazos.length) return;
    const largos = trazos.map((t) => Number(t.dataset.largo) || 1);
    const total = largos.reduce((a, b) => a + b, 0);
    // cada trazo empieza cuando acaba el anterior, en proporción a su largo: parece una sola mano que dibuja
    let acc = 0;
    const tramos = largos.map((l) => {
      const t = [acc / total, (acc + l) / total];
      acc += l;
      return t;
    });
    trazos.forEach((t) => {
      t.style.strokeDasharray = '1 1';
      t.style.strokeDashoffset = calma ? '0' : '1';
    });
    if (calma) return;
    const pintar = (p: number) => {
      trazos.forEach((t, k) => {
        const [a, b] = tramos[k];
        const local = Math.min(1, Math.max(0, (p - a) / (b - a)));
        t.style.strokeDashoffset = String(1 - local);
        // sin esto, el remate redondo de cada trazo asomaría como un punto antes de empezar a dibujarse
        t.style.opacity = local > 0 ? '1' : '0';
      });
    };
    pintar(0);
    const modo = svg.closest('[data-manos-fijo]') ? 'fijo' : 'libre';
    ScrollTrigger.create({
      trigger: modo === 'fijo' ? (svg.closest('[data-manos-fijo]') as HTMLElement) : svg,
      start: modo === 'fijo' ? 'top 70%' : 'top 90%',
      end: modo === 'fijo' ? 'bottom 60%' : 'center 45%',
      scrub: 0.6,
      onUpdate: (st) => pintar(st.progress),
    });
  });
}

function magneticos() {
  if (calma || !finoPuntero) return;
  document.querySelectorAll<HTMLElement>('[data-magnetico]').forEach((el) => {
    // con «translate» (no «transform») para no pisar el :active que encoge el botón
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.2}px ${(e.clientY - r.top - r.height / 2) * 0.28}px`;
    });
    el.addEventListener('pointerleave', () => (el.style.translate = ''));
  });
}

function paralaje() {
  if (calma) return;
  document.querySelectorAll<HTMLElement>('[data-paralaje]').forEach((el) => {
    const cuanto = Number(el.dataset.paralaje || 10);
    gsap.fromTo(
      el,
      { yPercent: -cuanto / 2, scale: 1.1 },
      { yPercent: cuanto / 2, scale: 1.1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
}

function contadores() {
  document.querySelectorAll<HTMLElement>('[data-cuenta]').forEach((el) => {
    const fin = Number(el.dataset.cuenta);
    const decimales = Number(el.dataset.decimales || 0);
    const fmt = (v: number) => v.toLocaleString('es-ES', { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
    if (calma) return;
    const obj = { v: 0 };
    // el número real se queda en el HTML hasta que el contador entra en pantalla (lectores y buscadores leen 375, no 0)
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(obj, { v: fin, duration: 1.6, ease: 'power3.out', onUpdate: () => (el.textContent = fmt(obj.v)) }),
    });
  });
}

function videos() {
  const lista = document.querySelectorAll<HTMLVideoElement>('video[data-cine]');
  if (!lista.length) return;
  const botones = document.querySelectorAll<HTMLButtonElement>('[data-pausa]');
  let pausado = calma;
  try {
    if (localStorage.getItem('gure-pausa') === '1') pausado = true;
  } catch {}
  // WCAG 2.2.2: lo que se mueve solo (vídeo y marquesina) se puede parar, y se recuerda entre páginas.
  // El botón es un conmutador: etiqueta fija y estado en aria-pressed.
  const pintarBoton = () => {
    raiz.classList.toggle('pausa', pausado && !calma);
    botones.forEach((b) => b.setAttribute('aria-pressed', String(pausado)));
  };
  pintarBoton();
  if (calma) return;
  // el botón funciona aunque el vídeo no llegue a cargarse (ahorro de datos): sigue parando la marquesina
  botones.forEach((b) =>
    b.addEventListener('click', () => {
      pausado = !pausado;
      pintarBoton();
      lista.forEach((v) => (pausado ? v.pause() : v.currentSrc && v.play().catch(() => {})));
      try {
        localStorage.setItem('gure-pausa', pausado ? '1' : '0');
      } catch {}
    }),
  );
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? '')) return;
  const preparar = (v: HTMLVideoElement) => {
    v.querySelectorAll<HTMLSourceElement>('source[data-src]').forEach((s) => {
      const m = s.dataset.media;
      if (m && !window.matchMedia(m).matches) return s.remove();
      s.src = s.dataset.src!;
    });
    v.load();
    v.addEventListener('playing', () => v.classList.add('rodando'), { once: true });
  };
  const empezar = () =>
    lista.forEach((v) => {
      let listo = false;
      new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return v.pause();
        if (!listo) {
          preparar(v);
          listo = true;
        }
        if (!pausado) v.play().catch(() => {});
      }).observe(v);
    });
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  const luego = () => setTimeout(() => (idle ? idle(empezar, { timeout: 2000 }) : empezar()), 900);
  if (document.readyState === 'complete') luego();
  else window.addEventListener('load', luego, { once: true });
}

function acordeones() {
  // <details> con apertura suave (la altura se anima con la API nativa de interpolate-size donde exista)
  document.querySelectorAll<HTMLDetailsElement>('details[data-acordeon]').forEach((d) => {
    d.addEventListener('toggle', () => ScrollTrigger.refresh());
  });
}

// cada pieza arranca por separado: si una falla, las demás siguen funcionando
for (const f of [cabecera, panel, apariciones, manos, magneticos, paralaje, contadores, videos, acordeones]) {
  try {
    f();
  } catch (e) {
    console.error(e);
  }
}
// señal para el script en línea de Base.astro: si no llega, se quita la clase «js» y todo se ve quieto
(window as Window & { __gure?: boolean }).__gure = true;
