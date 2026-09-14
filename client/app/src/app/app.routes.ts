import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/pages/dashboard/dashboard')
        .then(m => m.Dashboard),
  },

  {
    path: 'projects',
    loadComponent: () =>
      import('./features/projects/pages/projects/projects')
        .then(m => m.Projects),
  },

  {
    path: 'tasks',
    loadComponent: () =>
      import('./features/tasks/pages/tasks/tasks')
        .then(m => m.Tasks),
  },

  {
    path: 'ai',
    loadComponent: () =>
      import('./features/ai/pages/ai/ai')
        .then(m => m.Ai),
  },

  {
    path: 'settings',
    loadComponent: () =>
      import('./features/settings/pages/settings/settings')
        .then(m => m.Settings),
  },
];