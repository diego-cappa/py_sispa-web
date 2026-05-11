import { Component, OnInit } from '@angular/core';
import { PersonalService } from '../../services/personal.service';
import { Personal } from '../../models/personal.model';
import { MatDialog } from '@angular/material/dialog';
import { PersonalFormDialogComponent } from '../../components/personal-form-dialog/personal-form-dialog.component';
import { ConfirmDialogComponent } from '../../../../shared/components/dialogs/confirm-dialog/confirm-dialog.component';
import { ViewChild } from '@angular/core';
import { MatAutocompleteTrigger } from '@angular/material/autocomplete';


/* =========================================================
CUSTOM ERROR MATCHER
========================================================= */


@Component({
  selector: 'app-personal-list',
  templateUrl: './personal-list.component.html',
  styleUrls: ['./personal-list.component.scss']
})
export class PersonalListComponent implements OnInit {

  // ===== DATA SOURCE =====
  listaPersonal: Personal[] = [];
  listaOriginal: Personal[] = [];
  listaFiltrada: Personal[] = [];

  // ===== FILTER STATE =====
  buscarTexto: string = '';
  areaSeleccionada: string = '';
  sedeSeleccionada: string = '';
  // ===== SORT =====
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' | '' = '';
  // ===== PAGINACIÓN =====
  paginaActual: number = 1;
  filasPorPagina: number = 10;
  totalPaginas: number = 1;
  paginas: number[] = [];
  @ViewChild(MatAutocompleteTrigger) autoTrigger!: MatAutocompleteTrigger;

  constructor(
    private dialog: MatDialog,
    private personalService: PersonalService

  ) {}

  // ===== LIFECYCLE =====


  ngOnInit(): void {

    this.buscarTexto = '';
    this.sugerencias = [];
    
    this.personalService.personal$.subscribe(data => {
    this.listaOriginal = data.filter(p => p.estado);

    this.listaPersonal = [...this.listaOriginal];
    this.listaFiltrada = [...this.listaOriginal];
    
      this.generarPaginas();
      


    });
    
  }

  // ===== FILTER LOGIC =====
  filtrosActivos(): boolean {
    return (
      this.buscarTexto.trim() !== '' ||
      this.areaSeleccionada !== '' ||
      this.sedeSeleccionada !== ''
      
    );
    
  }
  

aplicarFiltro(): void {

  const texto = this.buscarTexto.toLowerCase().trim();

  this.listaFiltrada = this.listaPersonal.filter(persona => {

    const nombreCompleto = (persona.nombres + ' ' + persona.apellidos).toLowerCase();

    const coincideTexto =
      texto === '' ||
      persona.documento.toLowerCase().includes(texto) ||
      nombreCompleto.includes(texto) ||
      persona.email.toLowerCase().includes(texto);

    const coincideArea =
      this.areaSeleccionada === '' ||
      persona.area === this.areaSeleccionada;

    const coincideSede =
      this.sedeSeleccionada === '' ||
      persona.sede === this.sedeSeleccionada;

    return coincideTexto && coincideArea && coincideSede;
  });

  this.paginaActual = 1;
  this.generarPaginas();
}

limpiarFiltros(): void {

  this.buscarTexto = '';
  this.areaSeleccionada = '';
  this.sedeSeleccionada = '';

  // 🔥 RESET SORT
  this.sortColumn = '';
  this.sortDirection = '';

  // 🔥 RESTAURAR ORIGINAL
  this.listaPersonal = [...this.listaOriginal];
  this.listaFiltrada = [...this.listaOriginal];

  this.paginaActual = 1;

  this.generarPaginas();
}

  // ===== SORT TABLE =====
 sortTable(column: string): void {

  // ===== MISMA COLUMNA =====
  if (this.sortColumn === column) {

    // ASC -> DESC
    if (this.sortDirection === 'asc') {

      this.sortDirection = 'desc';

    }

    // DESC -> RESET
    else if (this.sortDirection === 'desc') {

      this.sortDirection = '';
      this.sortColumn = '';

      // 🔥 RESTAURAR ORDEN ORIGINAL
      this.listaPersonal = [...this.listaOriginal];

      // 🔥 REAPLICAR FILTROS NORMALES
      this.aplicarFiltro();

      return;

    }

    // VACÍO -> ASC
    else {

      this.sortDirection = 'asc';

    }

  }

  // ===== NUEVA COLUMNA =====
  else {

    this.sortColumn = column;
    this.sortDirection = 'asc';

  }

  // ===== APLICAR SORT =====
  this.listaFiltrada.sort((a: any, b: any) => {

    let valueA = a[column];
    let valueB = b[column];

    // ===== NULL SAFETY =====
    valueA = valueA ?? '';
    valueB = valueB ?? '';

    // ===== FECHAS =====
    if (column.toLowerCase().includes('fecha')) {

      valueA = new Date(valueA).getTime();
      valueB = new Date(valueB).getTime();

    }

    // ===== STRING =====
    if (typeof valueA === 'string') {

      valueA = valueA.toLowerCase().trim();
      valueB = valueB.toLowerCase().trim();

    }

    // ===== COMPARAR =====
    if (valueA < valueB) {
      return this.sortDirection === 'asc' ? -1 : 1;
    }

    if (valueA > valueB) {
      return this.sortDirection === 'asc' ? 1 : -1;
    }

    return 0;

  });

  this.paginaActual = 1;
  this.generarPaginas();
}

    // ===== METODO ICONO SORT =====
  getSortIcon(column: string): string {

    if (this.sortColumn !== column) {
      return 'unfold_more';
    }

    if (this.sortDirection === 'asc') {
      return 'keyboard_arrow_up';
    }

    if (this.sortDirection === 'desc') {
      return 'keyboard_arrow_down';
    }

    return 'unfold_more';
  }


  // ===== DIALOG ACTIONS =====
openCreate(): void {
  if (this.autoTrigger) {
    this.autoTrigger.closePanel();
  }

  this.buscarTexto = '';

  const dialogRef = this.dialog.open(PersonalFormDialogComponent, {
    width: '950px',
    maxWidth: '98vw',
    maxHeight: '98vh',
    data: null
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {

    }
  });

}


openEdit(personal: Personal): void {
  if (this.autoTrigger) {
      this.autoTrigger.closePanel();
    }
  const dialogRef = this.dialog.open(PersonalFormDialogComponent, {
    width: '950px',
    maxWidth: '98vw',
    maxHeight: '98vh',
    data: personal
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {

    }
  });

}


delete(id: number): void {

  const dialogRef = this.dialog.open(ConfirmDialogComponent, {
    width: '350px',
    disableClose: true,
    data: { 
      mensaje: '¿Está seguro de eliminar este registro?',
      textoConfirmar: 'Eliminar',
      textoCancelar: 'Cancelar'
    }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result === 'salir') {
      this.personalService.delete(id);

    }
  });

}
imprimirListado(): void {
  window.print();
}

// 🔥 OBTENER DATOS PAGINADOS
getDatosPaginados(): Personal[] {
  const inicio = (this.paginaActual - 1) * this.filasPorPagina;
  return this.listaFiltrada.slice(inicio, inicio + this.filasPorPagina);
}

// 🔥 CAMBIAR PÁGINA
cambiarPagina(p: number): void {
  this.paginaActual = p;
  this.generarPaginas();
}

// 🔥 ANTERIOR
anterior(): void {
  if (this.paginaActual > 1) {
    this.paginaActual--;
    this.generarPaginas();
  }
}

// 🔥 SIGUIENTE
siguiente(): void {
  if (this.paginaActual < this.totalPaginas) {
    this.paginaActual++;
    this.generarPaginas();
  }
}

// 🔥 CAMBIAR FILAS
cambiarFilas(event: any): void {
  this.filasPorPagina = +event.value;
  this.paginaActual = 1;
  this.generarPaginas();
}

// 🔥 GENERAR BOTONES DE PÁGINA (máx 3 visibles)
generarPaginas(): void {
  this.totalPaginas = Math.ceil(this.listaFiltrada.length / this.filasPorPagina);

  let inicio = Math.max(this.paginaActual - 1, 1);
  let fin = Math.min(inicio + 2, this.totalPaginas);

  if (fin - inicio < 2) {
    inicio = Math.max(fin - 2, 1);
  }

  this.paginas = [];
  for (let i = inicio; i <= fin; i++) {
    this.paginas.push(i);
  }
}
sugerencias: Personal[] = [];


filtrarSugerencias(): void {
  const texto = this.buscarTexto.toLowerCase().trim();

  if (!texto) {
    this.sugerencias = [];
    return;
  }

  const palabras = texto.split(' ');

  this.sugerencias = this.listaPersonal.filter(p => {
    const nombreCompleto = (p.nombres + ' ' + p.apellidos).toLowerCase();

    return palabras.every(palabra =>
      nombreCompleto.includes(palabra) ||
      p.documento.includes(palabra)
    );
  }).slice(0, 5);
}



trackById(index: number, item: Personal): number {
  return item.id;
}


}
