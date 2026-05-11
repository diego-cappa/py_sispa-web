import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BlankComponent } from './shared/components/layouts/blank/blank.component';
import { FullComponent } from './shared/components/layouts/full/full.component';

const routes: Routes = [
  {
    path: '',
    component: BlankComponent,
    children: [
      {
        path: '',
        redirectTo: '/index/IniciarSesion',
        pathMatch: 'full',
      },
      {
        path: 'index',
        loadChildren: () =>
          import('./auth/authentication.module').then(
            (m) => m.AuthenticationModule
          ),
      },
    ],
  },

  {
    path: '',
    component: FullComponent,
    children: [
      {
        path: 'inicio',
        loadChildren: () =>
          import('./modules/inicio/inicio.module').then(
            (m) => m.InicioModule
          ),
      },
      {
        path: 'legajo',
        loadChildren: () =>
          import('./modules/legajo/legajo.module').then(
            (m) => m.LegajoModule
          ),
      },
      {
        path: 'config-maestros',
        loadChildren: () =>
          import('./modules/config-maestros/config-maestros.module').then(
            (m) => m.ConfigMaestrosModule
          ),
      },

      // 🔵 AQUÍ VA PERSONAL
      {
        path: 'personal',
        loadChildren: () =>
          import('./modules/personal/personal.module').then(
            (m) => m.PersonalModule
          ),
      }

    ],
  },

  {
    path: '**',
    redirectTo: 'authentication/error',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}