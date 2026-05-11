import { Component, Inject, Optional, ViewChild, AfterViewInit, model, signal, computed, inject, OnInit} from '@angular/core';
import { MatTableDataSource, MatTable } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DatePipe } from '@angular/common';import { CustomPaginatorIntl } from '../../../../../../../assets/i18n/custom-paginator';
import { MatSort } from '@angular/material/sort';
import { OficinasService } from '../../../services/oficinas.service';
import { SedesService } from '../../../services/sedes.service';
import { Sedes } from '../../../entity/sedes.interface';
import { Oficina } from '../../../entity/oficinas.interface';
import { OficinasFormModalComponent } from '../../components/oficinas-form-modal/oficinas-form-modal.component';
import { SedesFormModalComponent } from '../../components/sedes-form-modal/sedes-form-modal.component';
import { AuthService } from '../../../../../../core/services/auth.service';

@Component({
  templateUrl: './configuraciones.component.html',
})

export class ConfiguracionesComponent implements AfterViewInit, OnInit {
  //Tabla 1 Oficinas
  // searchText: any;
  displayedColumns: string[] = [
    'id',
    'oficina',
    'sede',
    'acciones',
  ];
  
  //Tablas 2 Sedes
  // searchText2: any;
  displayedColumns2: string[] = [
    'id',
    'sede',
    'direccion',
    'tipo',
    'acciones',
  ];

  dataSourceOficinas!: MatTableDataSource<Oficina['data'][number]>;
  dataSourceSedes!: MatTableDataSource<Sedes['data'][number]>;
  Oficinas!: Oficina;
  Sedes!: Sedes;

  inputBusquedaOficina: string = '';
  inputBusquedaSede: string = '';

  @ViewChild('paginatorOficinas', { static: true }) paginatorOficinas: MatPaginator = Object.create(null);
  @ViewChild('paginatorSedes', { static: true }) paginatorSedes: MatPaginator = Object.create(null);

  @ViewChild(MatSort) sortOfic!: MatSort; 
  @ViewChild(MatSort) sort!: MatSort; 

  oficinasApisServices= inject(OficinasService);
  sedesApiServices = inject(SedesService);

  constructor(public dialog: MatDialog, public datePipe: DatePipe, private paginatorIntl: CustomPaginatorIntl, private authService: AuthService) {
    authService.autoSignInPages();
  }

  ngOnInit(): void {
    this.cargarTablaSedes(); 
    this.cargarTablaOficinas();
  }

  ngAfterViewInit(): void {
    this.paginatorIntl.changes.subscribe(() => {
    });
  }

  applyFilter1(filterValue: string): void {
    this.dataSourceOficinas.filter = filterValue.trim().toLowerCase();
  }

  applyFilter2(filterValue: string): void {
    this.dataSourceSedes.filter = filterValue.trim().toLowerCase();
  }

  //Funciones para Oficinas
  vaciarBusquedaOficina(){
    this.inputBusquedaOficina = '';
    this.cargarTablaOficinas();
  }

  cargarTablaOficinas(){
    this.oficinasApisServices.getAllOficinas()
      .subscribe((resp: Oficina) => {
        this.Oficinas = resp
        this.dataSourceOficinas = new MatTableDataSource<Oficina['data'][number]>(this.Oficinas.data);
        this.dataSourceOficinas.paginator = this.paginatorOficinas;
        this.dataSourceOficinas.sort = this.sortOfic;
        console.log('Data Source Oficinas: ', this.dataSourceOficinas);
      })   
  }

  ModalRegistrarOficina(action: string, obj: any): void {
    const modalDataRegistrarOficina = { ...obj, action };
    const dialogRef = this.dialog.open(OficinasFormModalComponent, {
      data: modalDataRegistrarOficina,
      disableClose: true,
      width: '50%',
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.cargarTablaOficinas();
        console.log('Oficinas Recargadas');
      }
    });
  }

  ModalEditarOficina(action: string, obj:any): void{
    const modalDataActualizarOficina = { ...obj, action };
    const dialogRef = this.dialog.open(OficinasFormModalComponent, {
      data: modalDataActualizarOficina,
      disableClose: true,
      width: '50%',
    })
      dialogRef.afterClosed().subscribe((result) => {
        if (result) {
          console.log('Oficinas Recargadas');
          this.cargarTablaOficinas();
        }
      });  
  }

  ModalBorrarOficina(action: string, obj:any): void{
    // obj.action = action;
    const modalDataBorrarOficina = { ...obj, action };
    const dialogRef = this.dialog.open(OficinasFormModalComponent, {
      data: modalDataBorrarOficina,
      disableClose: true,
    })
    // this.oficinasApisServices.setOficinaElegida(obj.idOficina);
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.oficinasApisServices.borrarOficina(obj.idOficina).subscribe({
          next: (respuesta) => {
            console.log('Oficina borrado Exitosamente!');
            this.cargarTablaOficinas();            
          } 
        });
      }
    });
  }  

  //Funciones para Sedes
  vaciarBusquedaSede(){
    this.inputBusquedaSede = '';
    this.cargarTablaSedes();
  }
 
  cargarTablaSedes(){
    this.sedesApiServices.getAllSedes()
      .subscribe((resp: Sedes) => {
        this.Sedes = resp
        this.dataSourceSedes = new MatTableDataSource<Sedes['data'][number]>(this.Sedes.data);
        this.dataSourceSedes.paginator = this.paginatorSedes;
        this.dataSourceSedes.sort = this.sort;
        console.log('Data Source Sedes: ', this.dataSourceSedes);
      })   
  }

  ModalRegistrarSede(action: string, obj: any): void {
    const modalDataRegistrarSede = { ...obj, action };
    const dialogRef = this.dialog.open(SedesFormModalComponent, {
      data: modalDataRegistrarSede,
      disableClose: true,
      width: '50%',
    });
    dialogRef.afterClosed().subscribe((result) => {
      if(result){
        console.log('Sedes Recargadas');
        this.cargarTablaSedes();
      }
    });
  }

  ModalActualizarSede(action: string, obj:any): void{
    const modalDataActualizarSede = { ...obj, action };
    const dialogRef = this.dialog.open(SedesFormModalComponent, {
      data: modalDataActualizarSede,
      disableClose: true,
      width: '50%',
    });
    dialogRef.afterClosed().subscribe((result) => {
      if(result){
        console.log('Sedes Recargadas');
        this.cargarTablaSedes();
      }
    });
  }

  ModalBorrarSede(action: string, obj:any): void{
    const modalDataBorrarSede = { ...obj, action };
    const dialogRef = this.dialog.open(SedesFormModalComponent, {
      data: modalDataBorrarSede,
      disableClose: true,
    })
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.sedesApiServices.borrarSede(obj.idSede).subscribe({
          next: (respuesta) => {
            console.log('¡Sede Borrada Exitosamente!');
            this.cargarTablaSedes();            
          },   
        });
      }
    });
  }

}
