/**
 * Movimiento propio de la portada. Cada efecto cuenta algo:
 * - La pregunta: el vídeo se recoge en una tarjeta al bajar, como quien pasa de la sala de espera a la consulta.
 * - La hora: el capítulo se fija y el reloj cuenta los minutos de la sesión mientras se encienden los cuatro momentos.
 * - ¿Qué te duele?: una foto real sigue al cursor por la lista.
 * - Bajo el mismo techo: cada servicio se apila sobre el anterior.
 * - Tienen nombre: el equipo pasa en horizontal.
 * - La marquesina de nombres acelera con la velocidad del scroll.
 * Nada de esto corre con «reducir movimiento»: la portada se lee igual, quieta.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { calma, finoPuntero, lenis } from './site';

gsap.registerPlugin(ScrollTrigger);
const escritorio = window.matchMedia('(min-width: 901px) and (min-height: 620px)');

function heroe() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const media = hero?.querySelector<HTMLElement>('[data-hero-media]');
  const texto = hero?.querySelector<HTMLElement>('[data-hero-texto]');
  if (!hero || !media || !texto) return;
  // entrada: el vídeo pasa de desenfocado a foco
  gsap.fromTo(media, { scale: 1.08, filter: 'blur(14px)' }, { scale: 1, filter: 'blur(0px)', duration: 1.8, ease: 'expo.out', clearProps: 'filter' });
  const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  tl.to(media, { scale: 0.9, borderRadius: 32, yPercent: 6, ease: 'none' }, 0).to(texto, { yPercent: -18, opacity: 0, ease: 'none' }, 0);
}

function hora() {
  const sec = document.querySelector<HTMLElement>('[data-hora]');
  const carril = sec?.querySelector<HTMLElement>('[data-hora-carril]');
  const min = sec?.querySelector<HTMLElement>('[data-hora-min]');
  const avance = sec?.querySelector<SVGCircleElement>('[data-hora-avance]');
  const pasos = sec ? Array.from(sec.querySelectorAll<HTMLElement>('[data-paso]')) : [];
  if (!sec || !carril || !min || !avance || !pasos.length) return;
  let st: ScrollTrigger | null = null;
  const pintar = (p: number) => {
    const m = Math.round(p * 60);
    min.textContent = String(m).padStart(2, '0');
    avance.style.strokeDashoffset = String(1 - p);
    // cuatro momentos, por cuartos de hora
    const activo = Math.min(pasos.length - 1, Math.floor(p * pasos.length));
    pasos.forEach((el, i) => el.classList.toggle('activo', i === activo));
  };
  const montar = () => {
    if (escritorio.matches && !st) {
      sec.classList.add('hora--anima');
      pintar(0);
      st = ScrollTrigger.create({ trigger: carril, start: 'top top', end: 'bottom bottom', scrub: 0.4, onUpdate: (s) => pintar(s.progress) });
    } else if (!escritorio.matches && st) {
      st.kill();
      st = null;
      sec.classList.remove('hora--anima');
      min.textContent = '60';
      avance.style.strokeDashoffset = '0';
    }
    ScrollTrigger.refresh();
  };
  montar();
  escritorio.addEventListener('change', montar);
}

function duele() {
  const sec = document.querySelector<HTMLElement>('[data-duele]');
  const flot = sec?.querySelector<HTMLElement>('[data-duele-foto]');
  if (!sec || !flot || !finoPuntero) return;
  const img = document.createElement('img');
  img.alt = '';
  img.decoding = 'async';
  flot.appendChild(img);
  const x = gsap.quickTo(flot, 'x', { duration: 0.6, ease: 'power3' });
  const y = gsap.quickTo(flot, 'y', { duration: 0.6, ease: 'power3' });
  sec.querySelectorAll<HTMLAnchorElement>('[data-foto]').forEach((a) => {
    a.addEventListener('pointerenter', () => {
      if (!a.dataset.foto) return flot.classList.remove('ve');
      if (img.getAttribute('src') !== a.dataset.foto) img.src = a.dataset.foto;
      flot.classList.add('ve');
    });
  });
  sec.addEventListener('pointermove', (e) => {
    x(e.clientX + 28);
    y(e.clientY - flot.offsetHeight / 2);
  });
  sec.querySelector('ul')?.addEventListener('pointerleave', () => flot.classList.remove('ve'));
}

function techo() {
  const tarjetas = Array.from(document.querySelectorAll<HTMLElement>('[data-tarjeta]'));
  if (!tarjetas.length || getComputedStyle(tarjetas[0]).position !== 'sticky') return;
  tarjetas.forEach((t, i) => {
    const siguiente = tarjetas[i + 1];
    if (!siguiente) return;
    // la tarjeta de atrás se encoge y se oscurece mientras llega la siguiente
    gsap.to(t, {
      scale: 0.94,
      filter: 'brightness(0.82)',
      ease: 'none',
      scrollTrigger: { trigger: siguiente, start: 'top bottom', end: 'top 30%', scrub: true },
    });
  });
}

function pan() {
  const sec = document.querySelector<HTMLElement>('[data-pan]');
  const fijo = sec?.querySelector<HTMLElement>('[data-pan-fijo]');
  const pista = sec?.querySelector<HTMLElement>('[data-pan-pista]');
  if (!sec || !fijo || !pista) return;
  let tween: gsap.core.Tween | null = null;
  const distancia = () => Math.max(0, pista.scrollWidth - document.documentElement.clientWidth + 2 * parseFloat(getComputedStyle(pista.parentElement!).paddingLeft));
  const montar = () => {
    if (escritorio.matches && !tween) {
      sec.classList.add('gente--pan');
      tween = gsap.to(pista, {
        x: () => -distancia(),
        ease: 'none',
        scrollTrigger: { trigger: fijo, start: 'top top', end: () => `+=${distancia()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
    } else if (!escritorio.matches && tween) {
      tween.scrollTrigger?.kill();
      tween.kill();
      tween = null;
      gsap.set(pista, { clearProps: 'x' });
      sec.classList.remove('gente--pan');
    }
    ScrollTrigger.refresh();
  };
  montar();
  escritorio.addEventListener('change', montar);
  // con teclado: al enfocar una tarjeta, el scroll vertical se coloca donde esa tarjeta queda a la vista
  pista.addEventListener('focusin', (e) => {
    const st = tween?.scrollTrigger;
    const tarjeta = (e.target as HTMLElement).closest('li');
    if (!st || !tarjeta) return;
    const d = distancia();
    const objetivo = Math.min(d, Math.max(0, tarjeta.offsetLeft - parseFloat(getComputedStyle(pista.parentElement!).paddingLeft)));
    const y = st.start + (d ? objetivo / d : 0) * (st.end - st.start);
    // después del desplazamiento que hace el propio navegador al enfocar, que llevaría a la vertical de la tarjeta
    requestAnimationFrame(() => {
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    });
  });
}

function marquesina() {
  const pista = document.querySelector<HTMLElement>('[data-marquesina] .marquesina__pista');
  const l = lenis;
  if (!pista || !l) return;
  const anims = pista.getAnimations();
  let actual = 1;
  let aplicado = 1;
  gsap.ticker.add(() => {
    actual += (1 + Math.min(Math.abs(l.velocity) / 5, 6) - actual) * 0.08;
    if (Math.abs(actual - aplicado) < 0.02) return;
    aplicado = actual;
    anims.forEach((a) => (a.playbackRate = aplicado));
  });
}

if (!calma) {
  heroe();
  hora();
  duele();
  techo();
  pan();
  marquesina();
  // las fuentes y las imágenes cambian las alturas: se recalculan los disparadores cuando todo ha cargado
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
