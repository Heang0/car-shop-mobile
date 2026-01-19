import { Routes } from '@angular/router';
import { IntroGuard, IntroRedirectGuard } from './guards/intro.guard';

export const routes: Routes = [
  {
    path: 'intro',
    loadComponent: () => import('./intro/intro.page').then(m => m.IntroPage),
    canMatch: [IntroRedirectGuard], // Show intro only if not seen before
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.routes').then(m => m.tabsRoutes),
    canMatch: [IntroGuard], // Show tabs only if intro has been seen
  },
  {
    path: 'car/:id',
    loadComponent: () => import('./car-detail/car-detail.page').then(m => m.CarDetailPage),
  },
  {
    path: '',
    redirectTo: '/intro', // Default to intro, which will redirect if already seen
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: '/tabs/home',
  },
];