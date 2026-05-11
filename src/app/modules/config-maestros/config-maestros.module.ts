import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ConfiguracionesComponent } from './permisos/presentation/pages/configuraciones/configuraciones.component';
import { OficinasFormModalComponent } from './permisos/presentation/components/oficinas-form-modal/oficinas-form-modal.component';
import { AgregarConfirmacionComponent } from './permisos/presentation/components/agregar-confirmacion/agregar-confirmacion.component';
import { SedesFormModalComponent } from './permisos/presentation/components/sedes-form-modal/sedes-form-modal.component';
import { AgregarConfirmacionSedesComponent } from './permisos/presentation/components/agregar-confirmacion-sedes/agregar-confirmacion-sedes.component';
import { PersonalComponent } from './permisos/presentation/pages/personal/personal.component';
import { PersonalFormModalComponent } from './permisos/presentation/components/personal-form-modal/personal-form-modal.component';
import { PersAgregarConfirmacionComponent } from './permisos/presentation/components/pers-agregar-confirmacion/pers-agregar-confirmacion.component';
import { RouterModule } from '@angular/router';
import { ConfigMaestrosRoutes } from './config-maestros.routing';
import { MaterialModule } from '../../material.module';
import { MatNativeDateModule } from '@angular/material/core';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { CustomPaginatorIntl } from '../../../assets/i18n/custom-paginator';

// icons
import { TablerIconsModule } from 'angular-tabler-icons';
import * as TablerIcons from 'angular-tabler-icons/icons';


@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(ConfigMaestrosRoutes),
    MaterialModule,
    TablerIconsModule.pick(TablerIcons),
    MatFormFieldModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule,
    MatNativeDateModule,
    NgScrollbarModule,
    MatAutocompleteModule,
    TranslateModule
  ],
  exports: [TablerIconsModule],
  declarations: [
    ConfiguracionesComponent, //Oficinas y Sedes
    OficinasFormModalComponent,
    AgregarConfirmacionComponent,
    SedesFormModalComponent,
    AgregarConfirmacionSedesComponent,
    PersonalComponent,
    PersonalFormModalComponent,
    PersAgregarConfirmacionComponent
  ],
  providers: [DatePipe,  CustomPaginatorIntl],
})
export class ConfigMaestrosModule { }
