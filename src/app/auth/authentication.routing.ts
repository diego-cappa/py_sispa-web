import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { PasswordOlvidadaComponent } from './password-olvidada/password-olvidada.component';

// import { AppSideLoginComponent } from './side-login/side-login.component';
// import { AppSideLoginComponent } from './side-login/side-login.component';
// import { AppBoxedForgotPasswordComponent } from './boxed-forgot-password/boxed-forgot-password.component';
// import { AppBoxedLoginComponent } from './boxed-login/boxed-login.component';
// import { AppBoxedRegisterComponent } from './boxed-register/boxed-register.component';
// import { AppBoxedTwoStepsComponent } from './boxed-two-steps/boxed-two-steps.component';
// import { AppErrorComponent } from './error/error.component';
// import { AppMaintenanceComponent } from './maintenance/maintenance.component';
// import { AppSideForgotPasswordComponent } from './side-forgot-password/side-forgot-password.component';
// import { AppSideRegisterComponent } from './side-register/side-register.component';
// import { AppSideTwoStepsComponent } from './side-two-steps/side-two-steps.component';

export const AuthenticationRoutes: Routes = [
    {
      path: '',
      children: [
        {

          path: 'IniciarSesion',
          title: 'Sistema Talento',
          component: LoginComponent,
        },
        {
          path: 'RecuperarPassword',
          component: PasswordOlvidadaComponent,
        }
      ],
    },
  ];
