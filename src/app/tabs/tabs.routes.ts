import { Routes } from '@angular/router';

export const tabsRoutes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('../home/home.page').then(m => m.HomePage),
  },
  {
    path: 'favorites',
    loadComponent: () => import('../favorites/favorites.page').then(m => m.FavoritesPage),
  },
  {
    path: 'explore',
    loadComponent: () => import('../home/home.page').then(m => m.HomePage), // Using home as explore for now
  },
  {
    path: 'compare',
    loadComponent: () => import('../favorites/favorites.page').then(m => m.FavoritesPage), // Using favorites as compare for now
  },
  {
    path: 'profile',
    loadComponent: () => import('../profile/profile.page').then(m => m.ProfilePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];