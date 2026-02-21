import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./home/home').then(m => m.Home) },
  { path: 'services', loadComponent: () => import('./services/services').then(m => m.Services) },
  { path: 'why-us', loadComponent: () => import('./why-us/why-us').then(m => m.WhyUs) },
  { path: 'experience', loadComponent: () => import('./experience/experience').then(m => m.Experience) },
  { path: 'about', loadComponent: () => import('./about/about').then(m => m.About) },
  { path: 'contact', loadComponent: () => import('./contact/contact').then(m => m.Contact) },
  { path: 'careers', loadComponent: () => import('./careers/careers').then(m => m.Careers) },
  { path: 'privacy', loadComponent: () => import('./privacy/privacy').then(m => m.Privacy) },
  { path: 'terms', loadComponent: () => import('./terms/terms').then(m => m.Terms) },
];