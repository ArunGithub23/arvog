// src/app/features/products/products.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from '../../core/auth/auth.guard';

export const productsRoutes: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./product-list/product-list.component').then(
        m => m.ProductListComponent
      )
  },
  {
    path: 'new',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./product-form/product-form.component').then(
        m => m.ProductFormComponent
      )
  },
  {
    path: ':id/edit',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./product-form/product-form.component').then(
        m => m.ProductFormComponent
      )
  }
];
