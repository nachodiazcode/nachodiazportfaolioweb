import { Injectable, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';

/** Secciones que se centran verticalmente al anclar, en vez de pegarse arriba. */
const CENTERED_SECTIONS = new Set(['stack']);

/**
 * Desplazamiento a secciones de la página.
 *
 * Los enlaces de navegación usan `[routerLink]="[]" [fragment]="..."` en vez de
 * `href="#id"`: con un `<base href>` presente, un href de solo fragmento se
 * resuelve contra el base y no contra la URL actual, así que desde /fullstack
 * "#inicio" saltaba a "/" y te sacaba del portafolio full-stack.
 *
 * El routerLink deja el href correcto (compartible, clic con rueda), pero
 * cancela el salto nativo del navegador. El scroll lo hacemos aquí de forma
 * explícita en vez de depender de que el anchor scrolling del router se dispare.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private viewport = inject(ViewportScroller);

  constructor() {
    // El anchor scrolling del router corre después del clic e ignora
    // `scroll-margin-top`; con este offset las secciones centradas quedan
    // igual llegue el scroll por el router o por scrollToFragment.
    this.viewport.setOffset(() => [0, this.anchorOffset(location.hash.slice(1))]);
  }

  scrollToFragment(fragment: string): void {
    const target = document.getElementById(fragment);
    if (!target) return;
    const behavior = this.scrollBehavior();
    if (CENTERED_SECTIONS.has(fragment)) {
      const top = target.getBoundingClientRect().top + window.scrollY - this.anchorOffset(fragment);
      window.scrollTo({ top, behavior });
      return;
    }
    // El `scroll-margin-top` de styles.css deja aire para el navbar flotante.
    target.scrollIntoView({ behavior, block: 'start' });
  }

  /** Quien pide menos movimiento no recibe un desplazamiento animado. */
  private scrollBehavior(): ScrollBehavior {
    if (typeof matchMedia !== 'function') return 'smooth';
    return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  }

  /**
   * Distancia desde el borde superior para que el contenido quede bajo el navbar,
   * con un tercio del aire libre arriba y dos abajo (el centro exacto se ve bajo).
   */
  anchorOffset(fragment: string): number {
    const section = CENTERED_SECTIONS.has(fragment) ? document.getElementById(fragment) : null;
    if (!section) return 0;
    const style = getComputedStyle(section);
    const padTop = parseFloat(style.paddingTop);
    const content = section.offsetHeight - padTop - parseFloat(style.paddingBottom);
    const navBottom = document.querySelector('[data-nav]')?.getBoundingClientRect().bottom ?? 0;
    const free = window.innerHeight - navBottom;
    return Math.max(0, navBottom + Math.max(0, (free - content) / 3) - padTop);
  }
}
