import { Component, Inject, inject, model, OnInit, Optional } from '@angular/core';
import { ContratosService } from '../../../services/contratos.service';
import { PersonalService } from '../../../../../config-maestros/permisos/services/personal.service';
import { OficinasService } from '../../../../../config-maestros/permisos/services/oficinas.service';
import { DatePipe } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Personal } from '../../../../../config-maestros/permisos/entity/personal.interface';
import { ContrAgregarConfirmacionComponent } from '../contr-agregar-confirmacion/contr-agregar-confirmacion.component';
import { SedesService } from '../../../../../config-maestros/permisos/services/sedes.service';
import { ContratoUrlById, LocalDataContratos } from '../../../entity/contratos.interface';

@Component({
  selector: 'app-contratos-form-modal',
  templateUrl: './contratos-form-modal.component.html'
})
export class ContratosFormModalComponent implements OnInit {
  action: string;
  local_data_contratos: LocalDataContratos;
  deshabilitado: boolean;
  deshabilitadoCulminacionContrato: boolean;
  deshabfechafin: boolean;

  personaInput: any;
  filteredEmployees: any[] = [];
  filteredEmployeesAny: any = [];
  oficinas: any = []; 
  sedes: string[] = []; 

  ContratosApisService = inject(ContratosService);
  PersonalApisService = inject(PersonalService

  );
  OficinasApisService= inject(OficinasService);
  SedesApisService = inject(SedesService);
  
  //Datos Contratos
  idPersona !: number ;

  archivo1!: File;
  nombreArchivoContrato: string = '';
  archivo2!: File;
  nombreCulminacionContrato: string = '';

  ContratoUrlEditar!: ContratoUrlById;
  // IdParaEditarContrat: any;
  
  empleadosMod: any = [];
  personalElegido: any = [];
  oficinaElegido: any = []
  sedeElegida: any = [];
  sedeElegidaTipo2: any = [];
  empleadoBorrar: any =[];
  personalBorrar: any =[];
  empleadoDel: string = '';
  newidContrato: number;

  cargosOptions: { idCargo: number; descripcion: string;}[] = [];
  oficinasOptions: { idOficina: number; descripcion: string;}[] = [];
  sedesOptions: { idSede: number; descripcion: string; idTipoSede: number}[] = [];
  isEmployeeSelected: boolean = false; // Nueva propiedad para controlar la selección

  constructor(
    public datePipe: DatePipe,
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<ContratosFormModalComponent>,

    @Optional() @Inject(MAT_DIALOG_DATA) public dataContratos: LocalDataContratos,
  ) {
    this.local_data_contratos = { ...dataContratos };
    this.action = this.local_data_contratos.action;
    this.deshabilitado = false;
    this.deshabilitadoCulminacionContrato = false;
    this.deshabfechafin = false;
    this.newidContrato = 0;
  }

  ngOnInit(): void {
    if (this.action === 'Registrar Contrato') {
      this.local_data_contratos.fechaCese =  null;
      this.cargarCargos();
      this.cargarOficinas();
      this.cargarSedes();
      this.cargarNuevoId();
      this.cargarEmpleados();
      //console.log('local_data.imagePath: ', this.local_data.imagePath);
    } else if (this.action === 'Actualizar Contrato') {
      if(this.local_data_contratos.idContrato){
        this.getContratoDataById(this.local_data_contratos.idContrato);
      }
      this.cargarCargos();
      this.cargarOficinas();
      this.cargarSedes();
      this.cargarEmpleados();
    } else if (this.action === 'Borrar'){
      // console.log('local_data_contratos BORRAR: ', this.local_data_contratos);
      this.cargarNombreContratoParaBorrar();
    } 
  }

  [key: string]: any;

  //Div del Persona
  limpiarInputPersona(): void {
    this.isEmployeeSelected = false; // Reinicia la selección
    this.personaInput = ''; // Limpia el input
    this.local_data_contratos.idPersona = undefined; // Resetea el id de la persona
  }

  formatoRemuneracion(event: any): void {
    let inputValue = event.target.value;
    inputValue = inputValue.replace(/[^0-9.]/g, '');
    const parts = inputValue.split('.');
    if (parts.length > 2) {
      inputValue = parts[0] + '.' + parts.slice(1).join('');
    }
    if (parts[1] && parts[1].length > 2) {
      inputValue = parts[0] + '.' + parts[1].substring(0, 2);
    }
    this.local_data_contratos.remuneracion = inputValue;
    event.target.value = this.local_data_contratos.remuneracion;
  }

  formatInputNroTarjeta(event: any): void{
    let inputValueNroTarjeta = event.target.value;
    inputValueNroTarjeta = inputValueNroTarjeta.replace(/[^0-9a-zA-Z-]/g, '');
    this.local_data_contratos.nroTarjeta = inputValueNroTarjeta;
    event.target.value = this.local_data_contratos.nroTarjeta;
  }

  cargarNuevoId(){
    this.ContratosApisService.getNextIdContratos().subscribe(nextId => {
      this.newidContrato = parseInt(nextId, 10);
      // console.log('newidcontrato: ', this.newidContrato)
    })
  }

  cargarEmpleados(){
    this.PersonalApisService.getAllPersonal().subscribe(resp => {
      this.empleadosMod = resp.data;
      // console.log('this.empleadosMod: ', this.empleadosMod);
    });    
  }

  cargarCargos(){
    this.ContratosApisService.getCargos().subscribe((respCargos: any) => {
      // console.log('respCargos: ', respCargos.data)
      this.cargosOptions = respCargos.data.map((item: { idCargo: any; descripcion: any; }) => ({
        idCargo: item.idCargo,
        descripcion: item.descripcion,
      }));
      // console.log('cargosOptions: ', this.cargosOptions);
    });
  }

  cargarOficinas(){
    this.OficinasApisService.getAllOficinas().subscribe((respOficinas: any) => {
      // console.log('respCargos: ', respOficinas.data)
      this.oficinasOptions = respOficinas.data.map((item: { idOficina: any; descripcion: any; }) => ({
        idOficina: item.idOficina,
        descripcion: item.descripcion,
      }));
      // console.log('oficinasOptions: ', this.oficinasOptions);
    });
  }

  cargarSedes(){
    this.SedesApisService.getAllSedes().subscribe((respSedes: any) => {
      // console.log('respSedes: ', respSedes.data)
      this.sedesOptions = respSedes.data.map((item: { idSede: any; descripcion: any; idTipoSede: any }) => ({
        idSede: item.idSede,
        descripcion: item.descripcion,
        idTipoSede: item.idTipoSede
      }));
      // console.log('sedesOptions: ', this.sedesOptions);
    });
  }

  filterEmployees(value: string): void {
    this.personaInput = value; // Guardar el valor ingresado
    // console.log('personaInput: ', this.personaInput);
    if (value.length >= 3) {
      const filterValue = value.toLowerCase();
      this.filteredEmployeesAny = this.empleadosMod.filter((employee: { nombres: string; apellidoPaterno: string; apellidoMaterno: string; nroDocumento: { toString: () => string | string[]; }; }) => 
        employee.nombres.toLowerCase().includes(filterValue) ||
        employee.apellidoPaterno.toLowerCase().includes(filterValue) ||
        employee.apellidoMaterno.toLowerCase().includes(filterValue) ||
        employee.nroDocumento.toString().includes(filterValue)
      );
    } else {
      this.filteredEmployeesAny = []; // Limpiar las opciones si hay menos de 3 caracteres
    }
  }
  
  // Nuevo método para manejar la selección de un empleado
  seleccionarPersonal(employee: Personal['data'][number]): void {
    this.isEmployeeSelected = true;
    this.personaInput = `${employee.nroDocumento} - ${employee.nombres} ${employee.apellidoPaterno} ${employee.apellidoMaterno}`; 
  
    console.log('employee elegido: ', employee);
    this.local_data_contratos.nroDocumento = employee.nroDocumento;
    this.local_data_contratos.idPersona = employee.idPersona;
    this.local_data_contratos.nombres = employee.nombres;
    this.local_data_contratos.apellidoPaterno = employee.apellidoPaterno;
    this.local_data_contratos.apellidoMaterno = employee.apellidoMaterno;
   
    this.filteredEmployeesAny = []; // Limpiar la lista filtrada
    // console.log('personaElegida ID: ', this.local_data_contratos.idPersona);
    // console.log('personaInput 1: ', this.personaInput);
  }

  // Método para verificar si se ha seleccionado un empleado al perder el foco
  verificarSeleccionPersonal(): void {
    this.isEmployeeSelected = this.local_data_contratos.idPersona !== undefined;
    // console.log('employeeSelected fin 1: ', this.isEmployeeSelected)
  }

  onDeshabilitadoCulminacionEmpty(): void {
    if (!this.deshabilitadoCulminacionContrato) {
      this.local_data_contratos.fechaCese = null; 
      this.local_data_contratos.documentoCese = '';
    }
  }

  onDeshabilitadoEmpty(): void {
    if (!this.deshabilitado) {
      this.local_data_contratos.idSedeAdicional = 0; 
    }
  }

  vaciarFechas(event: KeyboardEvent, modelName: string): void {
    const key = event.key;
    const isDeleteKey = key === 'Backspace' || key === 'Delete';

    const isInvalidCharacter = !isDeleteKey;
    const input = event.target as HTMLInputElement;

    if (isInvalidCharacter) {
        event.preventDefault();
    }

    if (isDeleteKey) {
      input.value = '';
      this[modelName] = null;
    }
  }

  selectFileArchivoContrato(event: any): void {
    // console.log('archivo1: ', this.archivo1);
    if (!event.target.files[0] || event.target.files[0].length === 0) {
      return;
    }
    // Obtén el archivo seleccionado
    const file = event.target.files[0];
    // Validar los tipos de archivo permitidos (PDF, Word)
    const mimeType = file.type;
    if (mimeType !== 'application/pdf' && mimeType !== 'application/msword' && mimeType !== 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      console.error('Tipo de archivo no permitido. Solo se permiten archivos PDF y Word.');
      return;
    }
    // Si el tipo de archivo es válido, puedes proceder
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (_event) => {
      this.nombreArchivoContrato = file.name;
      this.archivo1 = file;
      // console.log('Archivo Elegido (archivo1): ', this.archivo1)
      // console.log('Nombre del Archivo Elegido: ', this.nombreArchivoContrato);
    };
  }

  clearFileArchivoContrato(fileInput: any): void {
    this.nombreArchivoContrato = '';
    fileInput.value = '';
    this.archivo1 = fileInput.value.undefined;
    // console.log('archivo1borrado: ', this.archivo1)
  }

  selectFileCulminacionContrato(event: any): void {
    if (!event.target.files[0] || event.target.files[0].length === 0) {
      return;
    }
    // Obtén el archivo seleccionado
    const file = event.target.files[0];
    // Validar los tipos de archivo permitidos (PDF, Word)
    const mimeType = file.type;
    if (mimeType !== 'application/pdf' && mimeType !== 'application/msword' && mimeType !== 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      console.error('Tipo de archivo no permitido. Solo se permiten archivos PDF y Word.');
      return;
    }
    // Si el tipo de archivo es válido, puedes proceder
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (_event) => {
      this.nombreCulminacionContrato = file.name;
      this.archivo2 = file;
      // console.log('Archivo Elegido (archivo2): ', this.archivo2)
      // console.log('NOMBRE del Archivo Culminacion Contrato: ', this.nombreCulminacionContrato);
    };
  }

  clearFileCulminacionContrato(fileInput: any): void {
    this.nombreCulminacionContrato = '';
    fileInput.value = '';
    this.archivo2 = fileInput.value.undefined;
    // console.log('archivo2borrado: ', this.archivo2)
  }  

  registrarContrato() {
    if(this.local_data_contratos.idPersona && this.local_data_contratos.fechaInicio){

      const data = {
          idContrato: this.newidContrato,
          idPersona: this.local_data_contratos.idPersona,
          idOficina: this.local_data_contratos.idOficina ? this.local_data_contratos.idOficina : null,
          idSede: this.local_data_contratos.idSede ? this.local_data_contratos.idSede : null,
          nroTarjeta: this.local_data_contratos.nroTarjeta ? this.local_data_contratos.nroTarjeta : '',
          idCargo: this.local_data_contratos.idCargo ? this.local_data_contratos.idCargo : null,
          documentoInicio: this.local_data_contratos.documentoInicio ? this.local_data_contratos.documentoInicio : null,
          fechaInicio: new Date(new Date(this.local_data_contratos.fechaInicio).setUTCHours(0, 0, 0, 0)).toISOString().slice(0, 19),
          idDocumentoInicio: null,
          idSedeAdicional: this.local_data_contratos.idSedeAdicional ? this.local_data_contratos.idSedeAdicional : null,
          notas: this.local_data_contratos.notas ? this.local_data_contratos.notas : '',
          documentoCese: this.local_data_contratos.documentoCese ? this.local_data_contratos.documentoCese : null,
          fechaCese: this.local_data_contratos.fechaCese ? new Date(new Date(this.local_data_contratos.fechaCese).setUTCHours(0, 0, 0, 0)).toISOString().slice(0, 19) : null,
          idDocumentoCese: null,
          remuneracion: this.local_data_contratos.remuneracion ? Number(this.local_data_contratos.remuneracion) : null,
          vigente: true,
          // archivo: this.archivo1,
      };
  
      console.log('data Contrato Registrar: ', data);
        // this.ContratosApisService.registrarNewContrato(data).subscribe({
        //   next: (respuesta) => {
        //     console.log('¡Nuevo CONTRATO Registrado Exitosamente!');
        //     this.dialog.closeAll();
        //     this.dialog.open(ContrAgregarConfirmacionComponent);
        //   },   
        // }); 
      }
    }

    getContratoDataById(idContrat: number) {
      this.ContratosApisService.getContratoById(idContrat).subscribe(respuesta => {
        this.ContratoUrlEditar = respuesta;
        console.log('Contrato elegida ContratUrlEditar: ', this.ContratoUrlEditar);

        this.personaInput = `${this.local_data_contratos.nroDocumento} - ${this.local_data_contratos.nombres} ${this.local_data_contratos.apellidoPaterno} ${this.local_data_contratos.apellidoMaterno}`;

        if(this.ContratoUrlEditar.data.fechaInicio){
          this.local_data_contratos.fechaInicio = new Date(this.ContratoUrlEditar.data.fechaInicio);
        }
        if(this.ContratoUrlEditar.data.fechaCese != null){
          this.local_data_contratos.fechaCese = new Date(this.ContratoUrlEditar.data.fechaCese);
        }
        if(this.ContratoUrlEditar.data.fechaCese === null){
          this.local_data_contratos.fechaCese = null;
        }

        this.SedesApisService.getSedeById(this.ContratoUrlEditar.data.idSede).subscribe(resp => {
          this.sedeElegidaTipo2 = resp;
          if(this.sedeElegidaTipo2.data.idTipoSede === 2 ){
            this.local_data_contratos.idSedeAdicional = this.ContratoUrlEditar.data.idSede;
          }else{
            this.local_data_contratos.idSedeAdicional = null;
          };
        });

        this.local_data_contratos.fechaCreacion = new Date(this.ContratoUrlEditar.data.fechaCreacion);

        if(this.ContratoUrlEditar.data.fechaCese === null){
          this.deshabilitadoCulminacionContrato = false
        }else{
          this.deshabilitadoCulminacionContrato = true
        }

        if(!this.local_data_contratos.idSedeAdicional){
          this.deshabilitado = false
        }else{
          this.deshabilitado = true
        }

      })
    };

    actualizarContrato() {
      if(this.local_data_contratos.idContrato && this.local_data_contratos.idPersona && this.local_data_contratos.fechaInicio){

        const data = {
          idContrato: this.local_data_contratos.idContrato,
          idPersona: this.local_data_contratos.idPersona,
          idOficina: this.local_data_contratos.idOficina ? this.local_data_contratos.idOficina : null,
          idSede: this.local_data_contratos.idSede ? this.local_data_contratos.idSede : null,
          nroTarjeta: this.local_data_contratos.nroTarjeta ? this.local_data_contratos.nroTarjeta : '',
          idCargo: this.local_data_contratos.idCargo ? this.local_data_contratos.idCargo : null,
          documentoInicio: this.local_data_contratos.documentoInicio ? this.local_data_contratos.documentoInicio : null,
          fechaInicio: new Date(new Date(this.local_data_contratos.fechaInicio).setUTCHours(0, 0, 0, 0)).toISOString().slice(0, 19),
          idDocumentoInicio: null,
          idSedeAdicional: this.local_data_contratos.idSedeAdicional ? this.local_data_contratos.idSedeAdicional : null,
          notas: this.local_data_contratos.notas ? this.local_data_contratos.notas : '',
          documentoCese: this.local_data_contratos.documentoCese ? this.local_data_contratos.documentoCese : null,
          fechaCese: this.local_data_contratos.fechaCese ? new Date(new Date(this.local_data_contratos.fechaCese).setUTCHours(0, 0, 0, 0)).toISOString().slice(0, 19) : null,
          idDocumentoCese: null,
          remuneracion: this.local_data_contratos.remuneracion ? Number(this.local_data_contratos.remuneracion) : null,
          vigente: true,
        };
        console.log('data Contrat Editar: ', data)
          // this.ContratosApisService.actualizarContrato(this.local_data_contratos.idContrato, data).subscribe({
          //   next: (respuesta) => {
          //     console.log('Oficina Actualizada!');
          //  },
          // }); 
        }
    }

    cargarNombreContratoParaBorrar(){
      if(this.local_data_contratos.idContrato){
        this.ContratosApisService.getContratoById(this.local_data_contratos.idContrato).subscribe(resp => {
          this.empleadoBorrar = resp;
          this.PersonalApisService.getPersonalById(this.empleadoBorrar.data.idPersona).subscribe(resp =>{
            this.personalBorrar = resp.data;
            this.empleadoDel = this.personalBorrar.nombres + ' ' + this.personalBorrar.apellidoPaterno + ' ' + this.personalBorrar.apellidoMaterno;
            console.log('Empleado a Borrar: ', this.empleadoDel);
          })
        });
      }
    }

    doAction(): void {
      this.dialogRef.close({ event: this.action });
    }

    closeDialog(): void {
      this.dialogRef.close();
    }
}
