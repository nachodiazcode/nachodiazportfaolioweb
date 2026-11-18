import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, AfterViewInit, HostListener, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AudioService } from '../../services/audio.service';
import { ScrollService } from '../../services/scroll.service';
import { ContactInfo } from '../../models/profile.model';
import { CONTACT } from '../../data/contact.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() soundEnabled = true;
  @Input() brandName = 'Ignacio Díaz';
  @Input() role = '';
  @Input() photo = 'ignacio.jpg';
  @Input() contact: ContactInfo = CONTACT;
  @Input() cvHref = 'cv-ignacio-diaz.pdf';
  @Input() cvLabel = 'CV';
  /** true = descarga un archivo; false = navega a una ruta interna. */
  @Input() cvDownload = true;
  @Output() soundToggled = new EventEmitter<void>();
  @Output() menuOpened = new EventEmitter<void>();

  activeId = 'inicio';
  isShrunk = false;
  scrollProgress = '0%';
  cvMenuOpen = false;

  private resizeObserver?: ResizeObserver;
  private lockUntil = 0;
  private rafPending = false;

  constructor(
    private audioService: AudioService,
    private elRef: ElementRef<HTMLElement>,
    private scroller: ScrollService,
    private router: Router
  ) {}

  get currentUniverse(): 'frontend' | 'uxui' | 'fullstack' {
    const url = this.router.url.split('#')[0].split('?')[0];
    if (url.startsWith('/uxui')) return 'uxui';
    if (url.startsWith('/fullstack')) return 'fullstack';
    return 'frontend';
  }

  ngOnInit(): void {
    this.updateScroll();
  }

  ngAfterViewInit(): void {
    const linksEl = this.elRef.nativeElement.querySelector('.dock-links');
    if (linksEl && typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.updateIndicator());
      this.resizeObserver.observe(linksEl);
    }
    setTimeout(() => this.updateIndicator(), 80);
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onWindowScroll(): void {
    if (this.rafPending) return;
    this.rafPending = true;
    requestAnimationFrame(() => {
      this.rafPending = false;
      this.updateScroll();
    });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(e: MouseEvent): void {
    if (!this.cvMenuOpen) return;
    const wrap = this.elRef.nativeElement.querySelector('.cv-menu-wrap');
    if (wrap && !wrap.contains(e.target as Node)) {
      this.cvMenuOpen = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.cvMenuOpen) {
      this.cvMenuOpen = false;
    }
  }

  private updateScroll(): void {
    const se = document.scrollingElement || document.documentElement;
    const top = se.scrollTop || window.scrollY || 0;
    const max = (se.scrollHeight - se.clientHeight) || 1;
    this.scrollProgress = Math.max(0, Math.min(100, (top / max) * 100)).toFixed(2) + '%';

    this.isShrunk = top > 24;

    // Durante el smooth-scroll iniciado por clic, mantiene fijo el destino elegido
    if (Date.now() < this.lockUntil) {
      requestAnimationFrame(() => this.updateIndicator());
      return;
    }

    const ids = ['inicio', 'filosofia', 'sobre-mi', 'stack', 'proyectos', 'experiencia', 'educacion', 'contacto'];
    let active = ids[0];

    // Si llegó al final del documento, activa siempre "contacto" aunque el footer sea más corto que el viewport
    if (max > 120 && top + se.clientHeight >= se.scrollHeight - 48) {
      active = 'contacto';
    } else {
      for (const id of ids) {
        const s = document.getElementById(id);
        if (s && s.getBoundingClientRect().top <= Math.max(120, this.scroller.anchorOffset(id) + 28)) {
          active = id;
        }
      }
    }

    this.activeId = active;
    requestAnimationFrame(() => this.updateIndicator());
  }

  private updateIndicator(): void {
    const host = this.elRef.nativeElement;
    const indicator = host.querySelector<HTMLElement>('.dock-indicator');
    const active = host.querySelector<HTMLElement>('.dock-link.active');
    if (!indicator) return;
    if (!active || active.offsetWidth === 0) {
      indicator.style.opacity = '0';
      return;
    }
    indicator.style.opacity = '1';
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  playHover(): void {
    this.audioService.play('hover');
  }

  playClick(): void {
    this.audioService.play('click');
  }

  /** Suena el clic, fija el tab destino y baja suavemente a la sección. */
  goTo(fragment: string): void {
    this.audioService.play('click');
    this.cvMenuOpen = false;
    this.activeId = fragment;
    this.lockUntil = Date.now() + 750;
    requestAnimationFrame(() => this.updateIndicator());
    this.scroller.scrollToFragment(fragment);
  }

  toggleCvMenu(e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.audioService.play('click');
    this.cvMenuOpen = !this.cvMenuOpen;
  }

  closeCvMenu(): void {
    this.audioService.play('click');
    this.cvMenuOpen = false;
  }

  onToggleSound(e: Event): void {
    e.preventDefault();
    this.soundToggled.emit();
  }

  onOpenMenu(e: Event): void {
    e.preventDefault();
    this.cvMenuOpen = false;
    this.menuOpened.emit();
  }
}
