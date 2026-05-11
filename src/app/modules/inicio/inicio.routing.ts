import { Routes } from "@angular/router";
import { DashboardComponent } from "./permisos/presentation/pages/dashboard/dashboard.component";

export const InicioRoutes: Routes = [
    {
    path: '',
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent,
        title: 'Inicio',
        data: {
          urls: [
            { title: 'Inicio'},
            { title: 'Dashboard' },
          ],
        },
      }
    ],
  },
];