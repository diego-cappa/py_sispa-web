import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../material.module';
import { LegajoRoutes } from './legajo.routing';
import { LegajoPersonalComponent } from './permisos/presentation/pages/legajo-personal/legajo-personal.component';
import { ContratosComponent } from './permisos/presentation/pages/contratos/contratos.component';
import { ContratosFormModalComponent } from './permisos/presentation/components/contratos-form-modal/contratos-form-modal.component';
import { ContrAgregarConfirmacionComponent } from './permisos/presentation/components/contr-agregar-confirmacion/contr-agregar-confirmacion.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { MatNativeDateModule } from '@angular/material/core';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';

// icons
import { TablerIconsModule } from 'angular-tabler-icons';
import * as TablerIcons from 'angular-tabler-icons/icons';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(LegajoRoutes),
    MaterialModule,
    TablerIconsModule.pick(TablerIcons),
    MatFormFieldModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule,
    MatNativeDateModule,
    NgScrollbarModule,
    MatInputModule,
    MatAutocompleteModule
  ],
  declarations: [
    ContratosComponent,
    ContratosFormModalComponent,
    ContrAgregarConfirmacionComponent,

    LegajoPersonalComponent
  ],
  providers: [DatePipe],
})
export class LegajoModule { }
