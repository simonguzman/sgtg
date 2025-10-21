import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        component: MainLayoutComponent,
        children: [
          {
            path: '',
            redirectTo: 'bandeja-entrada',
            pathMatch: 'full'
          },
          {
            path: 'bandeja-entrada',
            loadChildren: () => import('./modules/notificaciones/notificaciones.routes')
              .then(m => m.notificacionesRoutes)
          },
          {
            path: 'usuarios',
            loadChildren: () => import('./modules/users/users.routes')
              .then(m => m.usersRoutes)
          },
          {
            path: 'propuesta',
            loadChildren: () => import('./modules/propuesta/propuesta.routes')
              .then(m => m.propuestaRoutes)
          },
          {
            path: 'anteproyecto',
            loadChildren: () => import('./modules/anteproyecto/anteproyecto.routes')
              .then(m => m.anteproyectoRoutes)
          },
          {
            path: 'trabajo-grado',
            loadChildren: () => import('./modules/trabajodegrado/trabajodegrado.routes')
              .then(m => m.trabajoDeGradoRoutes)
          },
          {
            path: 'estadisticas',
            loadChildren: () => import('./modules/estadisticas/estadisticas.routes')
              .then(m => m.estadisticasRoutes)
          }
        ]
      },
      {
        path: 'auth',
        loadChildren: () => import('./modules/auth/auth.routes')
          .then(m => m.authRoutes)
      },
      {
        path: '**',
        redirectTo: '' // Redirige a la ruta raíz, que a su vez redirige a bandeja-entrada
      }
    ]
  }
];
