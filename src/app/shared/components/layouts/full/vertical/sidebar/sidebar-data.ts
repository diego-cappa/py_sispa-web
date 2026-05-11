import { NavItem } from "./nav-item/nav-item";

export const navItems: NavItem[] = [
  {
    navCap: 'Inicio',
  },
  {
    displayName: 'Dashboard',
    iconName: 'chart-area',
    route: '/inicio/dashboard',
  },
  {
    navCap: 'Asistencia',
  },
  {
    displayName: 'Reg. Asistencia',
    iconName: 'point',
    route: '',
  },
  {
    displayName: 'Papeletas',
    iconName: 'point',
    route: '',
  },
  {
    displayName: 'Licencias',
    iconName: 'point',
    route: '',
  },
  {
    displayName: 'Vacaciones',
    iconName: 'point',
    route: '',
  },
  {
    displayName: 'Desplazamientos',
    iconName: 'point',
    route: '',
  },
  {
    displayName: 'Destaques',
    iconName: 'point',
    route: '',
  },
  {
    displayName: 'Programar Rol',
    iconName: 'point',
    route: '',
  },
  {
    displayName: 'Reportes',
    iconName: 'point',
    route: '',
    children: [
      {
        displayName: 'Faltas en el Mes',
        iconName: 'point',
        route: '',
      },
      {
        displayName: 'Personas por Oficina',
        iconName: 'point',
        route: '',
      },
      {
        displayName: 'Record Asistencia',
        iconName: 'point',
        route: '',
      },
      {
        displayName: 'Vacaciones / a cuenta',
        iconName: 'point',
        route: '',
      },
      {
        displayName: 'Cuadro Faltas y tardanzas',
        iconName: 'point',
        route: '',
      },
    ],
  },
  {
    navCap: 'Legajo y Escalafon',
  },
  {
    displayName: 'Contratos',
    iconName: 'point',
    route: '/legajo/contratos',
  },
  {
    displayName: 'Legajo Personal',
    iconName: 'point',
    route: '',
  },

  {
    navCap: 'Reportes',
  },
  {
    displayName: 'Record Asistencia',
    iconName: 'point',
    route: '',
  },

  {
    navCap: 'Config y Maestros',
  },
  {
    displayName: 'Personal',
    iconName: 'point',
    route: '/config-maestros/personal',
  },
  {
    displayName: 'Configuraciones',
    iconName: 'point',
    route: '/config-maestros/configuraciones',
  },
  {
    displayName: 'Maestros',
    iconName: 'point',
    route: '',
  },
  {
    displayName: 'Usuarios',
    iconName: 'point',
    route: '',
  },
  {
    navCap: 'Sistema',
  },
];
