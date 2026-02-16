import { Routes } from '@angular/router';
// import { Layout } from './core/layout/layout';
import { Layout } from './core/layout-new/components/layout/layout';
import { Dashboard } from './features/dashboard/dashboard';
import { Accounts } from './features/accounts/accounts';
import { Transactions } from './features/transactions/transactions';
import { Budgets } from './features/budgets/budgets';
import { authGuard } from './core/auth';
import { Banks } from './features/banks/banks';
import { Reports } from './reports/reports';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    canActivate: [authGuard], // Protect all routes under Layout
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'banks', component: Banks },
      { path: 'accounts', component: Accounts },
      { path: 'transactions', component: Transactions },
      { path: 'budgets', component: Budgets },
      { path: 'reports', component: Reports },
      // { path: 'uikit', loadChildren: () => import('./app/pages/uikit/uikit.routes') },
      // { path: 'documentation', component: Documentation },
      // { path: 'pages', loadChildren: () => import('./app/pages/pages.routes') },
    ],
  },
  {
    path: 'auth',
    loadChildren: () => import('./core/auth/routes').then((m) => m.authRoutes),
  },
  // Redirects for common routes
  { path: 'login', redirectTo: 'auth/login', pathMatch: 'full' },
  { path: 'register', redirectTo: 'auth/register', pathMatch: 'full' },
  // Uncomment and create these routes as needed:
  // { path: 'landing', component: Landing },
  // { path: 'notfound', component: Notfound },
  // { path: '**', redirectTo: '/notfound' },
];

// export const routes: Routes = [
//   {
//     path: '',
//     component: Layout,
//     loadChildren: () => [
//       {
//         path: 'dashboard',
//         loadComponent: () => import('./dashboard/dashboard').then((m) => m.Dashboard),
//       },
//       {
//         path: 'bank-accounts',
//         loadComponent: () => import('./bank-accounts/bank-accounts').then((m) => m.BankAccounts),
//       },
//       {
//         path: 'investments',
//         loadComponent: () => import('./investments/investments').then((m) => m.Investments),
//       },
//       {
//         path: 'reports',
//         loadComponent: () => import('./reports/reports').then((m) => m.Reports),
//       },
//     ],
//   },
// ];
