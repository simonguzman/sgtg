import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'usuarios',
        loadChildren: () => import ('./modules/users/users.routes'). then (m => m.usersRoutes)
      },
      {
        path:'**',
        redirectTo: 'bandeja-entrada',
        pathMatch: 'full'
      }
    ]
  }
];
