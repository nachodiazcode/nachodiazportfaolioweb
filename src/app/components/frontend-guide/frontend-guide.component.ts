import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrandLogoComponent } from '../brand-logo/brand-logo.component';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { FrontendGuide } from '../../models/profile.model';

/**
 * Una frase y dos tarjetas. El texto llega en el perfil.
 */
@Component({
  selector: 'app-frontend-guide',
  standalone: true,
  imports: [CommonModule, BrandLogoComponent, ScrollRevealDirective],
  templateUrl: './frontend-guide.component.html',
  styleUrls: ['./frontend-guide.component.css']
})
export class FrontendGuideComponent {
  @Input({ required: true }) guide!: FrontendGuide;
}
