import { Component, ViewChild, AfterViewInit, inject, OnInit} from '@angular/core';
import { MatTableDataSource, MatTable } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { DatePipe } from '@angular/common';
import { MatSort } from '@angular/material/sort';
import { PersonalService } from '../../../services/personal.service';
import { Personal } from '../../../entity/personal.interface';
import { PersonalFormModalComponent } from '../../components/personal-form-modal/personal-form-modal.component';
import { AuthService } from '../../../../../../core/services/auth.service';


@Component({
  templateUrl: './personal.component.html',
})
export class PersonalComponent implements AfterViewInit, OnInit {
  // @ViewChild(MatTable, { static: true }) table: MatTable<any> = Object.create(null);
  
  searchText: any;
  displayedColumns: any[] = [
    'orden',
    'id',
    'documento',
    'nombres',
    'direccion',
    'email',
    'fechaNac',
    'celular',
    'arealaboral',
    'sede',
    'fechafincontr',
    'acciones',
  ];

  dataSourcePers!: MatTableDataSource<Personal['data'][number]>;

  PersonalApisService = inject(PersonalService);
  
  // PersonalAny: any = [];
  Personal!: Personal;
  inputBusquedaPersonal: string = '';

  // @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);
  @ViewChild('paginatorPers', { static: true }) paginatorPers: MatPaginator = Object.create(null);

  @ViewChild(MatSort) sortPers!: MatSort; 

  constructor(public dialog: MatDialog, public datePipe: DatePipe, private authService: AuthService) {
    authService.autoSignInPages();  
  }

  ngOnInit(): void {
    this.cargarTablaPersonal();
  }

  ngAfterViewInit(): void {
  }

  cargarTablaPersonal(){

    this.PersonalApisService.getAllPersonal()
      .subscribe((resp: Personal) => {
        this.Personal = resp;
         this.dataSourcePers = new MatTableDataSource<Personal['data'][number]>(this.Personal.data);
         this.dataSourcePers.paginator = this.paginatorPers;
         this.dataSourcePers.sort = this.sortPers;
         console.log('Data Source Personal: ', this.dataSourcePers);
      })   
  }

  
  //PIPE PASARLO A PIPES
  formatFechaNac(fechaNac: Date): string {
    return this.datePipe.transform(fechaNac, "dd/MM/yyyy") || '';
  }

  formatFechaFinContr(fechaFC: Date): string {
    return this.datePipe.transform(fechaFC, 'dd/MM/yyyy') || '';
  }


  applyFilter1(filterValue: string): void {

  }

  vaciarBusquedaPersonal(){
      this.inputBusquedaPersonal = '';
  }


  //Modals

  openRegistrarPersonal(action: string, obj: any): void {
    const modalRegistrarPersonal = { ...obj, action };
    const dialogRef = this.dialog.open(PersonalFormModalComponent, {
      data: modalRegistrarPersonal,
      width: '85%',
      disableClose: true,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
       console.log('personal recargado');
      this.cargarTablaPersonal();
      }
    });
  }

  openActualizarPersonal(action: string, obj:any): void{
      const modalEditarPersonal = { ...obj, action };
      const dialogRef = this.dialog.open(PersonalFormModalComponent, {
        data: modalEditarPersonal,
        width: '85%',
        disableClose: true,
      })
        dialogRef.afterClosed().subscribe((result) => {
          if (result) {
           console.log('Personal Recargado');
           this.cargarTablaPersonal();
          }
        });
      
    }

  openBorrarPersonal(action: string, obj:any): void{
      const modalBorrarPersonal = { ...obj, action };
      const dialogRef = this.dialog.open(PersonalFormModalComponent, {
        data: modalBorrarPersonal,
        disableClose: true,
      })
      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.PersonalApisService.borrarPersonal(obj.idPersona).subscribe({
            next: (respuesta) => {
              console.log('PERSONAL borrado Exitosamente!');
              this.cargarTablaPersonal();            
            },   
          });
        }
      });
      
    }  
  
}
