/* =========================================================
IMPORTACIONES
- Angular core
- Formularios reactivos
- Angular Material
- Servicios
- Componentes reutilizables
========================================================= */

import { Component, Inject, OnInit, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl, FormGroupDirective, NgForm} from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialogRef, MatDialog } from '@angular/material/dialog';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';

import { PersonalService } from '../../services/personal.service';
import { ReniecService } from '../../services/reniec.service';
import { Personal } from '../../models/personal.model';

import { ConfirmDialogComponent } from '../../../../shared/components/dialogs/confirm-dialog/confirm-dialog.component';
import { CustomSnackbarComponent } from '../../../../shared/components/snackbar/custom-snackbar/custom-snackbar.component';
import { timeout } from 'rxjs/operators';



/* =========================================================
CUSTOM ERROR MATCHER
========================================================= */

export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(
    control: FormControl | null,
    form: FormGroupDirective | NgForm | null
  ): boolean {

    const isSubmitted = form && form.submitted;

    return !!(
      control &&
      control.invalid &&
      (control.touched || isSubmitted)
    );
  }
}


/* =========================================================
COMPONENTE PRINCIPAL
========================================================= */

@Component({
  selector: 'app-personal-form-dialog',
  templateUrl: './personal-form-dialog.component.html',
  styleUrls: ['./personal-form-dialog.component.scss']
})
export class PersonalFormDialogComponent implements OnInit, AfterViewInit {

  /* =====================================================
  VARIABLES
  ===================================================== */

  matcher = new MyErrorStateMatcher();

  personalForm!: FormGroup;

  isEditMode = false;
  isConsultando = false;
  isSaving = false;
  formSubmitted = false;
  documentoDuplicado = false;
  errorReniec = false;
  modoManual = false;
  isLoadingDni = false;
  estadoReniec: 'idle' | 'loading' | 'ok' | 'notfound' | 'error' = 'idle';
  huboErrorConexion = false;
  mostrarConexionRestablecida = false;




  /* FOTO */
  fotoPreview: string | ArrayBuffer | null = null;
  nombreArchivo = 'Sin archivo seleccionado';

  /* FECHAS */
  maxFechaNacimiento = new Date(
    new Date().getFullYear() - 18,
    new Date().getMonth(),
    new Date().getDate()
  );

  maxFechaIngreso = new Date();
  minFechaIngreso: Date | null = null;
  minFechaFinContrato: Date | null = null;

  /* UX */
  placeholderDocumento = 'Ingrese DNI';
  loadingReniec = false;
  mensajeDocumentoNoEncontrado = false;

  personaEncontrada: boolean = false;
  bloquearPorConsulta = false;


  private datepickerWasOpened: { [key: string]: boolean } = {};

  /* =========================================================
  CONSTRUCTOR
  ========================================================= */

  constructor(
    private fb: FormBuilder,
    private personalService: PersonalService,
    private reniecService: ReniecService,
    private dialogRef: MatDialogRef<PersonalFormDialogComponent>,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: Personal | null
  ) {
    this.dialogRef.disableClose = true;
  }

  /* =========================================================
  INIT
  ========================================================= */

  ngOnInit(): void {

    this.personalForm = this.fb.group(
      {
        id: [null],
        tipoDocumento: ['DNI', Validators.required],
        documento: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
        usarIngresoManual: [false],

        nombres: ['', [Validators.required, this.soloLetrasValidator, this.noGenericoValidator]],
        apellidos: ['', [Validators.required, this.soloLetrasValidator, this.noGenericoValidator]],
        direccion: ['', [Validators.required, this.noGenericoValidator]],
        email: ['', [Validators.required, Validators.email]],
        celular: ['', [Validators.required, Validators.pattern(/^9[0-9]{8}$/)]],

        fechaNacimiento: ['', [Validators.required, this.validarEdadMinima]],
        fechaIngreso: ['', Validators.required],
        fechaFinContrato: [{ value: '', disabled: true }, Validators.required],

        area: ['', Validators.required],
        sede: ['', Validators.required],
        tipoPersonal: ['', Validators.required],
        modalidadContrato: ['', Validators.required],

        estado: [true],
        fotografiaUrl: ['']
      },
      {
        validators: [
          this.validarContrato.bind(this),
          this.validarIngresoEdad.bind(this)
        ]
      }
    );

      this.personalForm.get('documento')?.valueChanges.subscribe(() => {

        const control = this.personalForm.get('documento');

        // 🔥 SOLO si ya hubo consulta antes
        if (this.estadoReniec !== 'idle') {

          this.estadoReniec = 'idle';
          this.modoManual = false;

          // 🔥 eliminar SOLO errores de RENIEC (NO tocar los de Angular)
          if (control?.errors) {
            const { reniec, reniecError, ...otrosErrores } = control.errors;

            control.setErrors(
              Object.keys(otrosErrores).length ? otrosErrores : null
            );
          }

          // 🔥 limpiar nombres
          this.personalForm.patchValue({
            nombres: '',
            apellidos: ''
          }, { emitEvent: false });
        }

      });
      
  
    /* ================= SUSCRIPCIONES ================= */

    this.personalForm.get('tipoDocumento')?.valueChanges.subscribe(tipo => {
      this.actualizarValidacionDocumento(tipo);

      // 🔥 LIMPIAR TODO CUANDO CAMBIA TIPO
      const doc = this.personalForm.get('documento')?.value;

      if (doc) {
        this.personalForm.get('documento')?.updateValueAndValidity();
      }
      this.personalForm.get('nombres')?.reset();
      this.personalForm.get('apellidos')?.reset();
      this.errorReniec = false;

      this.placeholderDocumento =
        tipo === 'DNI' ? 'Ingrese DNI' :
        tipo === 'CE' ? 'Ingrese Carnet de extranjería' :
        tipo === 'PAS' ? 'Ingrese Pasaporte' :
        'Ingrese documento';
    });

      
      this.personalForm.get('usarIngresoManual')?.valueChanges.subscribe(manual => {
        const nombres = this.personalForm.get('nombres');
        const apellidos = this.personalForm.get('apellidos');
      });

      this.personalForm.get('fechaNacimiento')?.valueChanges.subscribe(fecha => {
        if (!fecha) return;

        const nacimiento = new Date(fecha);

        this.minFechaIngreso = new Date(
          nacimiento.getFullYear() + 18,
          nacimiento.getMonth(),
          nacimiento.getDate()
        );

        this.actualizarEstadoFechaIngreso();
      });


      const actualizarEstadoFechaFin = () => {
      const ingreso = this.personalForm.get('fechaIngreso')?.value;
      const modalidad = this.personalForm.get('modalidadContrato')?.value;
      const control = this.personalForm.get('fechaFinContrato');

      if (!control) return;

      if (ingreso && modalidad === 'CAS') {
        control.enable({ emitEvent: false });
        this.minFechaFinContrato = ingreso;
      } else {
        control.reset({ value: '', disabled: true }, { emitEvent: false });
        this.minFechaFinContrato = null;
      }


    };

    this.personalForm.get('fechaIngreso')?.valueChanges.subscribe(actualizarEstadoFechaFin);
    this.personalForm.get('modalidadContrato')?.valueChanges.subscribe(actualizarEstadoFechaFin);
    this.actualizarEstadoFechaIngreso();

    if (this.data) {
      this.isEditMode = true;
      this.personalForm.patchValue(this.data);
      this.fotoPreview = this.data.fotografiaUrl || null;

      setTimeout(() => actualizarEstadoFechaFin());
    }
  }

  /* =========================================================
  VALIDACIONES
  ========================================================= */
    validarContrato(group: FormGroup) {
    const ingreso = group.get('fechaIngreso')?.value;
    const fin = group.get('fechaFinContrato')?.value;

    if (!ingreso || !fin) return null;

    const fechaIngreso = new Date(ingreso);
    const fechaFin = new Date(fin);

    if (fechaFin < fechaIngreso) {
      group.get('fechaFinContrato')?.setErrors({ contratoInvalido: true });
      return { contratoInvalido: true };
    }

    return null;
  }

  validarIngresoEdad(group: FormGroup) {
    const nacimiento = group.get('fechaNacimiento')?.value;
    const ingreso = group.get('fechaIngreso')?.value;

    if (!nacimiento || !ingreso) return null;

    const minIngreso = new Date(
      new Date(nacimiento).getFullYear() + 18,
      new Date(nacimiento).getMonth(),
      new Date(nacimiento).getDate()
    );

    return new Date(ingreso) < minIngreso
      ? { ingresoAntesEdad: true }
      : null;
  }

  validarEdadMinima(control: FormControl) {
    if (!control.value) return null;

    const edad =
      new Date().getFullYear() -
      new Date(control.value).getFullYear();

    return edad < 18 ? { menorEdad: true } : null;
  }

  soloLetrasValidator(control: FormControl) {
    if (!control.value) return null;
    return /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(control.value)
      ? null
      : { soloLetras: true };
  }

  noGenericoValidator(control: FormControl) {
    if (!control.value) return null;

    const lista = ['casa', 'sn', 's/n', 'ninguno', 'na', 'n/a'];
    return lista.includes(control.value.toLowerCase())
      ? { valorGenerico: true }
      : null;
  }


  /* =========================================================
  RENIEC
  ========================================================= */
actualizarValidacionDocumento(tipo: string): void {
  const control = this.personalForm.get('documento');
  if (!control) return;

  const validatorsMap: any = {
    DNI: /^[0-9]{8}$/,
    CE: /^[0-9]{9,12}$/,
    PAS: /^[a-zA-Z0-9]{6,12}$/
  };

  const pattern = validatorsMap[tipo];

  control.setValidators(
    pattern
      ? [Validators.required, Validators.pattern(pattern)]
      : [Validators.required]
  );

  control.updateValueAndValidity();
}

  /* =========================================================
  RENIEC
  ========================================================= */
buscarDni(): void {

  const control = this.personalForm.get('documento') as FormControl;
  // 🔥 limpiar errores anteriores (incluye RENIEC)
  control.setErrors(null);

  // 🔥 Estado UX correcto
  control.markAsTouched();

  // 🔥 Validación profesional (usa tus validators, no lógica manual)
  if (control.invalid) {
    this.mostrarNotificacion('Ingrese un documento válido', 'warning');
    return;
  }

  const dni: string = control.value;

  // 🔥 Reset de estados UI
  this.isLoadingDni = true;
  this.modoManual = false;
  this.personaEncontrada = false;
  this.mensajeDocumentoNoEncontrado = false;
 this.estadoReniec = 'idle';
this.isLoadingDni = true;

this.reniecService.buscarDni(dni)
  .pipe(timeout(5000))
  .subscribe({

    next: (res) => {

      // 🔥 CASO: DNI NO EXISTE (pero hay conexión)
      if (!res || !res.nombres) {

        this.personalForm.patchValue({
          nombres: '',
          apellidos: ''
        });

        // 🔥 UNIFICAR ERROR CON ANGULAR
        control.setErrors({ reniec: true });

        this.estadoReniec = 'notfound';
        this.modoManual = true;
        this.isLoadingDni = false;

        return;
      }

      // 🔥 CASO: DNI ENCONTRADO
      this.personalForm.patchValue({
        nombres: res.nombres || '',
        apellidos: `${res.apellidoPaterno || ''} ${res.apellidoMaterno || ''}`.trim()
      });

      // 🔥 limpiar errores (IMPORTANTE)
      control.setErrors(null);

      this.estadoReniec = 'ok';
      this.huboErrorConexion = false;
      this.modoManual = false;
      this.isLoadingDni = false;
    },

    error: (err: any) => {

      this.personalForm.patchValue({
        nombres: '',
        apellidos: ''
      });

      // 🔥 UNIFICAR ERROR
      control.setErrors({ reniecError: true });

      this.estadoReniec = 'error';
      this.huboErrorConexion = true;
      this.modoManual = true;
      this.isLoadingDni = false;

      if (err?.name === 'TimeoutError') {
        this.mostrarNotificacion(
          'La consulta tardó demasiado. Intente nuevamente.',
          'warning'
        );
      } else {
        this.mostrarNotificacion(
          'Error de conexión con RENIEC.',
          'warning'
        );
      }
    }
  });
}





onDocumentoInput(): void {

  if (this.estadoReniec !== 'idle') {

    this.estadoReniec = 'idle';
    this.modoManual = false;

    this.personalForm.patchValue({
      nombres: '',
      apellidos: ''
    }, { emitEvent: false });

  }

}

  /* =========================================================
  GUARDAR
  ========================================================= */
guardar(): void {

  this.formSubmitted = true;

  if (this.isSaving) return;

  // 🔥 SI HAY ERRORES
  if (this.personalForm.invalid) {

    this.personalForm.markAllAsTouched();

    // 🔥 NUEVO: mensaje dinámico

    const faltantes = this.getCamposFaltantes();

    const mensaje =
      faltantes.length > 0
        ? `Falta ingresar información en: ${faltantes.join(', ')}`
        : 'Complete los campos obligatorios';

    this.mostrarNotificacion(mensaje, 'warning');

    return;
  }

  this.isSaving = true;

  const personal: Personal = this.personalForm.value;

  if (this.isEditMode) {
    this.personalService.update(personal);
  } else {
    this.personalService.add(personal);
  }

  this.mostrarNotificacion('Guardado correctamente', 'success');
  this.dialogRef.close(true);

  this.isSaving = false;
}
  /* =========================================================
  UTILIDADES
  ========================================================= */
  puedeHabilitarFechaIngreso(): boolean {
  const fechaNacimiento = this.personalForm.get('fechaNacimiento')?.value;
  const control = this.personalForm.get('fechaNacimiento');

  if (!fechaNacimiento) return false;
  if (control?.hasError('menorEdad')) return false;

  return true;
}

puedeAbrirFechaIngreso(): boolean {

  if (!this.puedeHabilitarFechaIngreso()) {
    this.mostrarNotificacion('Primero seleccione fecha de nacimiento válida', 'warning');
    return false;
  }

  return true;
}


actualizarEstadoFechaIngreso(): void {
  const control = this.personalForm.get('fechaIngreso');

  if (!control) return;

  if (this.puedeHabilitarFechaIngreso()) {
    control.enable({ emitEvent: false });
  } else {
    control.setValue('');
    control.disable({ emitEvent: false });
  }
}

  mostrarNotificacion(mensaje: string, tipo: any) {
    this.snackBar.openFromComponent(CustomSnackbarComponent, {
      duration: 3000,
      data: { mensaje, tipo }
    });
  }

  cancelar(): void {

    // 🔥 Si NO hay cambios → cierra directo
    if (!this.personalForm.dirty) {
      this.dialogRef.close();
      return;
    }

    // 🔥 Si HAY cambios → abre confirmación
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      disableClose: true,
      data: { mensaje: '¿Desea salir sin guardar los cambios?' }
    });

    dialogRef.afterClosed().subscribe(result => {

      if (result === 'salir') {
        // 🔥 Cierra TODO (modal pequeño + principal)
        this.dialogRef.close(true);
      }

      // 🔥 Si es 'cancelar' → no hace nada (se queda)
    });
  }

  /* =========================================================
  MÁS UTILIDADES
  ========================================================= */

  getMaxLengthDocumento(): number {
    const tipo = this.personalForm.get('tipoDocumento')?.value;

    return tipo === 'DNI'
      ? 8
      : tipo === 'CE' || tipo === 'PAS'
      ? 12
      : 15;
  }

  soloNumeros(event: KeyboardEvent) {
    if (!/[0-9]/.test(event.key)) event.preventDefault();
  }

  soloLetras(event: KeyboardEvent) {
    if (!/[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/.test(event.key)) event.preventDefault();
  }

  ngAfterViewInit(): void {
   /* setTimeout(() => {
    const el = document.querySelector('input[formControlName="documento"]') as HTMLElement;
    el?.focus();
    });
*/
  setTimeout(() => {
  const control = this.personalForm.get('documento');
  console.log('touched:', control?.touched);
  console.log('dirty:', control?.dirty);
});

  }
  
  onDocumentoKeyPress(event: KeyboardEvent): void {
    const tipo = this.personalForm.get('tipoDocumento')?.value;

    if (tipo === 'DNI') {
      this.soloNumeros(event);
    }
  }


onDatepickerOpen(campo: string): void {
  this.datepickerWasOpened[campo] = true;
}

onDatepickerClose(campo: string): void {
  if (this.datepickerWasOpened[campo]) {
    this.personalForm.get(campo)?.markAsTouched();
  }
}

  /* =========================================================
  VALIDACIÓN FECHAS
  ========================================================= */

  validarFechas(): void {
    const control = this.personalForm.get('fechaFinContrato');
    const fechaIngreso = this.personalForm.get('fechaIngreso')?.value;
    const fechaFin = control?.value;

    if (!control) return;

    if (!fechaIngreso || !fechaFin) {
      control.setErrors(null);
      return;
    }

    const ingreso = new Date(fechaIngreso);
    const fin = new Date(fechaFin);

    if (fin < ingreso) {
      control.setErrors({ contratoInvalido: true });
    } else {
      if (control.hasError('contratoInvalido')) {
        control.setErrors(null);
      }
    }
  }

  /* =========================================================
   SUBIDA DE IMAGEN
========================================================= */
onFileSelected(event: any): void {
  const file = event.target.files[0];

  if (!file) return;

  // Validar formato
  if (!file.type.match(/image\/(jpeg|png)/)) {
    this.mostrarNotificacion('Formato inválido (solo JPG/PNG)', 'error');
    return;
  }

  // Validar tamaño (2MB)
  if (file.size > 2 * 1024 * 1024) {
    this.mostrarNotificacion('Máx 2MB', 'error');
    return;
  }

  this.nombreArchivo = file.name;

  const reader = new FileReader();

  reader.onload = () => {
    this.fotoPreview = reader.result;

    this.personalForm.patchValue({
      fotografiaUrl: reader.result
    });
  };

  reader.readAsDataURL(file);
}
getCamposFaltantes(): string[] {
  const campos: any = {
    nombres: 'Nombres',
    apellidos: 'Apellidos',
    documento: 'Documento',
    celular: 'Celular',
    direccion: 'Dirección',
    email: 'Correo',
    fechaNacimiento: 'Fecha de nacimiento',
    fechaIngreso: 'Fecha de ingreso',
    fechaFinContrato: 'Fecha fin de contrato'
  };

  return Object.keys(this.personalForm.controls)
    .filter(key => {
      const control = this.personalForm.get(key);
      return control?.invalid;
    })
    .map(key => campos[key] || key);
}

}