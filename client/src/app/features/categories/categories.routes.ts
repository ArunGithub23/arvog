// // src/app/features/categories/categories.routes.ts
// import { Routes } from '@angular/router';
// import { authGuard } from '../../core/auth/auth.guard';

// export const categoriesRoutes: Routes = [
// 	{
// 		path: '',
// 		canActivate: [authGuard],
// 		loadComponent: () =>
// 			import('./category-list/category-list.component').then(
// 				m => m.CategoryListComponent
// 			)
// 	},
// 	{
// 		path: 'new',
// 		canActivate: [authGuard],
// 		loadComponent: () =>
// 			import('./category-form/category-form.component').then(
// 				m => m.CategoryFormComponent
// 			)
// 	},
// 	{
// 		path: ':id/edit',
// 		canActivate: [authGuard],
// 		loadComponent: () =>
// 			import('./category-form/category-form.component').then(
// 				m => m.CategoryFormComponent
// 			)
// 	}
// ];
