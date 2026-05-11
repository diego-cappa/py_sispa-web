import { Routes } from "@angular/router";
import { ConfiguracionesComponent } from "./permisos/presentation/pages/configuraciones/configuraciones.component";
import { PersonalComponent } from "./permisos/presentation/pages/personal/personal.component";



export const ConfigMaestrosRoutes: Routes = [
    {
        path: '',
        children: [
          {
            path: 'configuraciones',
            component: ConfiguracionesComponent,
            title: 'Configuraciones',
            data: {
              urls: [
                { title: 'Config & Maestros' },
                { title: 'Organigramas' },
              ],
            },
          },
          {
            path: 'personal',
            component: PersonalComponent,
            title: 'Personal',
            data: {
              urls: [
                { title: 'Config & Maestros'},
                { title: 'Personal' },
              ],
            },
          },
        ],
      },
]