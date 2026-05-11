import { Routes } from "@angular/router";
import { ContratosComponent } from "./permisos/presentation/pages/contratos/contratos.component";
import { LegajoPersonalComponent } from "./permisos/presentation/pages/legajo-personal/legajo-personal.component";


export const LegajoRoutes: Routes = [
    {
    path: '',
    children: [
      {
        path: 'contratos',
        component: ContratosComponent,
        title: 'Contratos',
        data: {
          urls: [
            { title: 'Legajon & Escalafon'},
            { title: 'Contratos' },
          ],
        },
      },
      {
        path: 'legajo-personal',
        component: LegajoPersonalComponent,
        data: {
          urls: [
         //   { title: 'Inicio', url: '/productosMenu/productos' },
            { title: 'Legajon & Escalafon'},
            { title: 'Legajo Personal' },
          ],
        },
      },
    ],
  },
];