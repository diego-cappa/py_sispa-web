import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonalRoutingModule } from './personal-routing.module';
import { PersonalListComponent } from './pages/personal-list/personal-list.component';
import { PersonalFormDialogComponent } from './components/personal-form-dialog/personal-form-dialog.component';

import { MatDialogModule } from '@angular/material/dialog';
import { MaterialModule } from '../../material.module';
import { MatInputModule } from '@angular/material/input';
import { ConfirmDialogComponent } from '../../shared/components/dialogs/confirm-dialog/confirm-dialog.component';
import { SharedModule } from '../../shared/shared.module';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MAT_DATE_LOCALE } from '@angular/material/core';

@NgModule({
  declarations: [
    PersonalListComponent,
    PersonalFormDialogComponent
  ],
  imports: [
    CommonModule,
    PersonalRoutingModule,
    MaterialModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatDatepickerModule,
    MatNativeDateModule,

  ],
  providers: [
    { provide: MAT_DATE_LOCALE, useValue: 'es-PE' }
  ]
})
export class PersonalModule { }
