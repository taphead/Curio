import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: '',
    redirectTo: 'catalogue',
    pathMatch: 'full',
  },
  {
    path: 'catalogue',
    loadComponent: () =>
      import('./features/catalogue/pages/catalogue-list/catalogue-list').then(
        (m) => m.CatalogueList
      ),
  },
  {
    // IMPORTANT: Keep 'catalogue/new' ABOVE 'catalogue/:id' so "new" isn't treated as an ID
    path: 'catalogue/new',
    loadComponent: () =>
      import('./features/catalogue/pages/artwork-form/artwork-form').then(
        (m) => m.ArtworkForm
      ),
  },
  {
    path: 'catalogue/:id/edit',
    loadComponent: () =>
      import('./features/catalogue/pages/artwork-form/artwork-form').then(
        (m) => m.ArtworkForm
      ),
  },
  {
    path: 'catalogue/:id',
    loadComponent: () =>
      import('./features/catalogue/pages/artwork-detail/artwork-detail').then(
        (m) => m.ArtworkDetail
      ),
  },
  {
    path: '**',
    redirectTo: 'catalogue',
  },
];
