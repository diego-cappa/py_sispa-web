import { Component, Inject, Optional, ViewChild, AfterViewInit, model, signal, computed, inject, OnInit} from '@angular/core';
import { MatTableDataSource, MatTable } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DatePipe } from '@angular/common';
import { FormControl, FormGroup } from '@angular/forms';
import { MatSort } from '@angular/material/sort';
import { PersonalService } from '../../../../../config-maestros/permisos/services/personal.service';
import { ContratosService } from '../../../services/contratos.service';
import { ContratosFormModalComponent } from '../../components/contratos-form-modal/contratos-form-modal.component';
import { Contratos, ContratosModificado } from '../../../entity/contratos.interface';
import { switchMap } from 'rxjs';
import { OficinasService } from '../../../../../config-maestros/permisos/services/oficinas.service';
import { SedesService } from '../../../../../config-maestros/permisos/services/sedes.service';
import { AuthService } from '../../../../../../core/services/auth.service';

@Component({
  selector: 'app-contratos',
  templateUrl: './contratos.component.html',
})
export class ContratosComponent implements AfterViewInit, OnInit {
  // @ViewChild(MatTable, { static: true }) table: MatTable<any> = Object.create(null);

  //Tabla
  searchText: any;
  displayedColumns: any[] = [
    'orden',
    'id',
    'documento',
    'nombres',
    'oficina',
    'documento2',
    'fechaini',
    'fechafin',
    'celular',
    'areaproyecto',
    'fechareg',
    'acciones',
  ];

  readonly range = new FormGroup({
    start: new FormControl<Date | null>(null),
    end: new FormControl<Date | null>(null),
  });

  dataSourceContrats!: MatTableDataSource<ContratosModificado['data'][number]>;

  ContratosApisService = inject(ContratosService);
  PersonalApisService = inject(PersonalService);
  OficinasApisService = inject(OficinasService);
  SedesApisService = inject(SedesService); 

  // ContratsAny: any = [];
  Contrato!: Contratos;

  empleados: any = [];
  oficinas: any = [];
  sedes: any = [];

  empleadoborrar: any =[];

  empleadDel: string = '';

  inputBuscarContrato: string = '';

  // @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator = Object.create(null);
  @ViewChild('contratosPers', { static: true }) contratosPers: MatPaginator = Object.create(null);

  @ViewChild(MatSort) sortContrats!: MatSort; 

  constructor(public dialog: MatDialog, public datePipe: DatePipe, private authService: AuthService) { 
    authService.autoSignInPages();
   }

  ngOnInit(): void {
    this.cargarTablaContratos();
  }
  
  cargarTablaContratos() {
    this.PersonalApisService.getAllPersonal().pipe(
      switchMap(resp => {
        this.empleados = resp.data;
        return this.OficinasApisService.getAllOficinas();
      }),
      switchMap(resp => {
        this.oficinas = resp.data;
        return this.SedesApisService.getAllSedes();
      }),
      switchMap(resp => {
        this.sedes = resp.data;
        return this.ContratosApisService.getAllContratos();
      })
    ).subscribe((resp: Contratos) => {

      this.Contrato = resp;
      this.dataSourceContrats = new MatTableDataSource<ContratosModificado['data'][number]>(this.Contrato.data);
  
      this.dataSourceContrats.data = this.dataSourceContrats.data.map(contrato => {
        const empleado = this.empleados.find((emp: { idPersona: number; }) => emp.idPersona === contrato.idPersona);
        //  console.log('empleadoS: ', empleado);
        return {
          ...contrato,
          nombres: empleado ? `${empleado.nombres}` : 'No disponible',
          apellidoPaterno: empleado ? `${empleado.apellidoPaterno}` : 'No disponible',
          apellidoMaterno: empleado ? `${empleado.apellidoMaterno}` : 'No disponible',
          idTipoDocumento: empleado ? `${empleado.idTipoDocumento}` : 'No disponible',
          nroDocumento: empleado ? `${empleado.nroDocumento}` : 'No disponible',
          telefono: empleado ? `${empleado.telefono}` : 'No disponible',
        };
      });

      this.dataSourceContrats.data = this.dataSourceContrats.data.map(contrato => {
        const oficinas = this.oficinas.find((ofic: { idOficina: number; }) => ofic.idOficina === contrato.idOficina);
        // console.log('oficinaS: ', oficinas);
        return {
          ...contrato,
          oficinaNombre: oficinas ? `${oficinas.descripcion}` : 'No disponible',
        };
      });

      this.dataSourceContrats.data = this.dataSourceContrats.data.map(contrato => {
        const sedes = this.sedes.find((sede: { idSede: number; }) => sede.idSede === contrato.idSede);
        // console.log('sedeS: ', sedes);
        // console.log('idTipoSedeS: ', sedes.idTipoSede )
        return {
          ...contrato,
          areaProyecto: sedes.idTipoSede === 2 ? `${sedes.descripcion}` : '',
        };
      });
  
      this.dataSourceContrats.paginator = this.contratosPers;
      this.dataSourceContrats.sort = this.sortContrats;
  
      console.log('Data Source Contratos: ', this.dataSourceContrats);
    });
  }
  
  ngAfterViewInit(): void {
    // this.dataSource.paginator = this.paginator;
  }

  //PIPE PASARLO A PIPES
  formatFechaIni(fechaNac: Date): string {
    return this.datePipe.transform(fechaNac, 'dd/MM/yyyy') || '';
  }

  formatFechaFin(fechaFC: Date): string {
    return this.datePipe.transform(fechaFC, 'dd/MM/yyyy') || '';
  }

  formatFechaReg(fechaReg: Date): string {
    return this.datePipe.transform(fechaReg, 'dd/MM/yyyy') || '';
  }

  applyFilter1(filterValue: string): void {
    // this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  vaciarBusqueda(){
    this.inputBuscarContrato = '';
  }

  openRegistrarContrato(action: string, obj: any): void {
    const modalRegistrarContrato = { ...obj, action };
    const dialogRef = this.dialog.open(ContratosFormModalComponent, {
      data: modalRegistrarContrato,
      width: "60%",
      disableClose: true,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.cargarTablaContratos();
        // this.cargarEmpleados();
      }
    });
  }

  openActualizarContrato(action: string, obj:any): void{
    const modalEditarContrato = { ...obj, action };
    const dialogRef = this.dialog.open(ContratosFormModalComponent, {
      data: modalEditarContrato,
      width: "60%",
      disableClose: true,
    })
      dialogRef.afterClosed().subscribe((result) => {
        if (result) {
          console.log('Personal Recargado');
          this.cargarTablaContratos();
          // this.cargarEmpleados();
        }
      });
        
  }
  openBorrarContrato(action: string, obj:any): void{
        const modalEditarContrato = { ...obj, action };
        const dialogRef = this.dialog.open(ContratosFormModalComponent, {
          data: modalEditarContrato,
          disableClose: true,
        })
        dialogRef.afterClosed().subscribe(result => {
          if (result) {
            this.ContratosApisService.borrarContrato(obj.idContrato).subscribe({
              next: (respuesta) => {
                console.log('Contrato borrado Exitosamente!');
                this.cargarTablaContratos();            
              },   
            });
          }
        });
        
      } 
}
