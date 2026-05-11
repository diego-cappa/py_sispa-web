import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InicioRoutes } from './inicio.routing';
import { MaterialModule } from '../../material.module';
import { MatFormFieldModule } from '@angular/material/form-field';

// icons
import { TablerIconsModule } from 'angular-tabler-icons';
import * as TablerIcons from 'angular-tabler-icons/icons';
import { DashboardComponent } from './permisos/presentation/pages/dashboard/dashboard.component';


@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(InicioRoutes),
    MaterialModule,
    TablerIconsModule.pick(TablerIcons),
    MatFormFieldModule,
  ],
  declarations: [
    DashboardComponent
  ],
  providers: [DatePipe],
})
export class InicioModule { }
