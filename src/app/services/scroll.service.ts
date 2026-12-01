import { Injectable, inject } from '@angular/core';
import { ViewportScroller } from '@angular/common';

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
  /** El router hace scroll justo después del clic, a veces con el hash viejo. */
  private pending = '';

  constructor() {
    this.viewport.setOffset(() => [0, this.navClearance(this.pending || location.hash.replace('#', ''))]);
  }

  scrollToFragment(fragment: string): void {
    const target = document.getElementById(fragment);
    if (!target) return;
    this.pending = fragment;
    const top = target.getBoundingClientRect().top + window.scrollY - this.navClearance(fragment);
    window.scrollTo({ top: Math.max(0, top), behavior: this.scrollBehavior() });
  }

  /** Quien pide menos movimiento no recibe un desplazamiento animado. */
  private scrollBehavior(): ScrollBehavior {
    if (typeof matchMedia !== 'function') return 'smooth';
    return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  }

  /**
   * Cuánto subir el scroll para que el titular quede ~40px bajo el dock.
   * En escritorio el despeje queda entre 96 y 110px cuando el título
   * arranca en el borde de la sección; si el título va más adentro
   * (padding o centrado), se descuenta ese hueco para no esconderlo
   * ni dejarlo a mitad de pantalla.
   * En pantallas angostas el dock va abajo.
   */
  navClearance(fragment?: string): number {
    if (!fragment || fragment === 'inicio') return 0;
    if (typeof matchMedia === 'function' && matchMedia('(max-width: 1180px)').matches) {
      return 28;
    }
    const navBottom = document.querySelector('[data-nav]')?.getBoundingClientRect().bottom ?? 72;
    const section = document.getElementById(fragment);
    const mark = section?.querySelector('h1, h2, .filosofia-kicker, .frontend-kicker') as HTMLElement | null;
    // offsetTop ignora el translate del scroll-reveal, que si no deja el título 30px más arriba.
    const inset = section && mark ? this.offsetWithin(mark, section) : 0;
    const clearance = navBottom + 40 - inset;
    if (inset < 48) return Math.round(Math.min(110, Math.max(96, navBottom + 40)));
    return Math.round(clearance);
  }

  /** Distancia de layout de `el` dentro de `ancestor`, sin transforms. */
  private offsetWithin(el: HTMLElement, ancestor: HTMLElement): number {
    let y = 0;
    let node: HTMLElement | null = el;
    while (node && node !== ancestor) {
      y += node.offsetTop;
      const parent = node.offsetParent as HTMLElement | null;
      if (!parent) break;
      node = parent;
    }
    return y;
  }

  /** Lo usa el indicador del navbar para saber qué sección está bajo el dock. */
  anchorOffset(_fragment: string): number {
    return 104;
  }
}
