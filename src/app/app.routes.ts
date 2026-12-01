import { Routes } from '@angular/router';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';
import { FRONTEND_PROFILE } from './data/profiles/frontend.profile';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: PortfolioComponent, data: { profile: FRONTEND_PROFILE } },
  { path: '**', redirectTo: '' }
];
