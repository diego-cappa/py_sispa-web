
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PersonalFormDialogComponent } from './personal-form-dialog.component';

/* =========================
   IMPORTS NECESARIOS
   - Formularios reactivos
   - Angular Material (según uso del componente)
========================= */
import { ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

/* 🔥 Material (ajusta según lo que uses) */
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

describe('PersonalFormDialogComponent', () => {

  let component: PersonalFormDialogComponent;
  let fixture: ComponentFixture<PersonalFormDialogComponent>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      /* =========================
         DECLARACIÓN DEL COMPONENTE
         - Usar declarations si NO es standalone
      ========================= */
      declarations: [PersonalFormDialogComponent],

      /* =========================
         IMPORTS NECESARIOS
         - Evita errores en tests (rojo)
      ========================= */
      imports: [
        ReactiveFormsModule,
        NoopAnimationsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule
      ]

    }).compileComponents();

    /* =========================
       CREACIÓN DEL COMPONENTE
    ========================= */
    fixture = TestBed.createComponent(PersonalFormDialogComponent);
    component = fixture.componentInstance;

    /* =========================
       DETECCIÓN DE CAMBIOS
    ========================= */
    fixture.detectChanges();
  });

  /* =========================
     TEST BÁSICO
     - Verifica que el componente se crea correctamente
  ========================= */
  it('should create', () => {
    expect(component).toBeTruthy();
  });

});
