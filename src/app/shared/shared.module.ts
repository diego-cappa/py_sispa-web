import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomSnackbarComponent } from './components/snackbar/custom-snackbar/custom-snackbar.component';

import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon'; // 🔥 IMPORTANTE

@NgModule({
  declarations: [
    CustomSnackbarComponent
  ],
  imports: [
    CommonModule,
    MatSnackBarModule,
    MatIconModule // 🔥 AQUÍ
  ],
  exports: [
    CustomSnackbarComponent
  ]
})
export class SharedModule {}
