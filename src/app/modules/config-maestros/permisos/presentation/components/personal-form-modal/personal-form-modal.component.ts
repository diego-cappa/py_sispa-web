import { Component, Inject, inject, OnInit, Optional } from '@angular/core';
import { PersonalService } from '../../../services/personal.service';
import { DatePipe } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { PersAgregarConfirmacionComponent } from '../pers-agregar-confirmacion/pers-agregar-confirmacion.component';
import { LocalDataPersonal } from '../../../entity/personal.interface';

@Component({
  selector: 'app-personal-form-modal',
  templateUrl: './personal-form-modal.component.html'
})
export class PersonalFormModalComponent implements OnInit {
  action: string;
  local_data_personas: LocalDataPersonal;
  newidPersonal: number;
  regPensionDefault: string = "ONP";
  emailPers: string = 'franklincappa@gmail.com';
  areaLabPers: string = 'Unidad Personal';
  sedePers: string = 'Principal';
  ubicacionOptions: string[] = [];
  lugarNacDisplay: string = '';

  imagePath: any
  nombreImagen: string = '';
 
  PersSexo : any = [];
  PersRegPens: any = [];
  PersonalApisService = inject(PersonalService);

  docOptions: { codigo: string; descripcion: string; activo: boolean }[] = [];
  tipoSangreOptions: { codigo: string; descripcion: string; activo: boolean }[] = [];
  sexoOptions: { codigo: string; descripcion: string; activo: boolean }[] = [];
  regPensionOptions: { codigo: string; descripcion: string; activo: boolean }[] = [];
  estadCivilOptions: { codigo: string; descripcion: string; activo: boolean }[] = [];
  ubigeoOptions: { codigo: string; departamento: string; provincia: string; distrito: string }[] = [];
  filteredUbigeoOptions: any[] = [];

  constructor(
    public datePipe: DatePipe,
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<PersonalFormModalComponent>,
    @Optional() @Inject(MAT_DIALOG_DATA) public dataPersonal: LocalDataPersonal,
  ) {
    this.local_data_personas = { ...dataPersonal };
    this.action = this.local_data_personas.action;
    this.newidPersonal = 0;

    if (this.imagePath === undefined) {
      this.imagePath = 'assets/images/profile/user-1.jpg';
    }
  }

  ngOnInit(): void {
    if (this.action === 'Registrar Personal') {
      // console.log('localdataPersonal Registrar: ', this.local_data_personas)
      this.cargarIDNewPersona();
      this.cargarSexos();
      this.cargarRegimenPensiones();
      this.cargarEstadosCiviles();
      this.cargarTipoDocumento();
      this.cargarTiposSangre();
      this.cargarUbigeos();
      // this.filteredUbigeoOptions = this.ubigeoOptions; // Inicializa con todas las opciones
    } else if (this.action === 'Actualizar Personal') {
      // console.log('localdataPersonal Actualizar: ', this.local_data_personas)
      this.newidPersonal = Number(this.local_data_personas.idPersona);
      this.cargarSexos();
      this.cargarRegimenPensiones();
      this.cargarEstadosCiviles();
      this.cargarTipoDocumento();
      this.cargarTiposSangre();
      this.cargarUbigeos();
      // this.getPersonalDataById(this.PersonalApisService.getPersonalElegido());
    } else if (this.action === 'Borrar'){
      // this.getPersonalDataById(this.PersonalApisService.getPersonalElegido());
    } 
  }

  [key: string]: any;

  cargarIDNewPersona(){
    this.PersonalApisService.getNextId().subscribe(nextId => {
      this.newidPersonal = parseInt(nextId, 10);
    });
  }

  cargarTipoDocumento (){
    this.PersonalApisService.getTipoDocumento().subscribe((tiposDocumentos: any) => {
      this.docOptions = tiposDocumentos.data.map((item: { codigo: any; descripcion: any; activo: any; }) => ({
        codigo: item.codigo,
        descripcion: item.descripcion,
        activo: item.activo
      }));
    });
  }

  cargarSexos (){
    this.PersonalApisService.getSexos().subscribe((tiposSexo: any) => {
      this.sexoOptions = tiposSexo.data.map((item: { codigo: any; descripcion: any; activo: any; }) => ({
        codigo: item.codigo,
        descripcion: item.descripcion,
        activo: item.activo
      }));
    });
  }

  cargarRegimenPensiones() {
    this.PersonalApisService.getRegimenPensiones().subscribe((RegimenPensiones: any) => {
      this.regPensionOptions = RegimenPensiones.data.map((item: { codigo: any; descripcion: any; activo: any; }) => ({
        codigo: item.codigo,
        descripcion: item.descripcion,
        activo: item.activo
      }));
    });
  }

  cargarTiposSangre() {
    this.PersonalApisService.getTipoSangre().subscribe((tiposSangre: any) => {
      this.tipoSangreOptions = tiposSangre.data.map((item: { codigo: any; descripcion: any; activo: any; }) => ({
        codigo: item.codigo,
        descripcion: item.descripcion,
        activo: item.activo
      }));
    });
  }

  cargarEstadosCiviles(){
    this.PersonalApisService.getEstadoCivil().subscribe((EstadosCiviles: any) => {
      this.estadCivilOptions = EstadosCiviles.data.map((item: { codigo: any; descripcion: any; activo: any; }) => ({
        codigo: item.codigo,
        descripcion: item.descripcion,
        activo: item.activo
      }));
    });
  }

  // Método para cargar ubigeos
  cargarUbigeos() {
    this.PersonalApisService.getUbigeos().subscribe((Ubigeos: any) => {
      this.ubigeoOptions = Ubigeos.data.map((item: { codigo: any; departamento: any; provincia: any; distrito: any }) => ({
        codigo: item.codigo,
        departamento: item.departamento,
        provincia: item.provincia,
        distrito: item.distrito
      }));

      // Inicializa las opciones filtradas
      this.filteredUbigeoOptions = this.ubigeoOptions;
      // console.log('filteredUbigeoOptions: ', this.filteredUbigeoOptions);
    });
  }

  // async cargarDatos() {
  //   const calls = [
  //     this.cargarSexos(),
  //     this.cargarRegimenPensiones(),
  //     this.cargarEstadosCiviles(),
  //     this.cargarTipoDocumento(),
  //     this.cargarTiposSangre(),
  //     this.cargarUbigeos(),
  //   ];
  //   await Promise.all(calls);
  // }

   // Método para filtrar opciones
   filterUbigeo(event?: Event) {
    let searchTerm: string;

    if (event) {
      const input = event.target as HTMLInputElement;
      searchTerm = input.value;
    } else {
      if(this.local_data_personas.ubigeo){
        searchTerm = this.local_data_personas.ubigeo;
      }
    }

    this.filteredUbigeoOptions = this.ubigeoOptions.filter(ubigeo => 
      ubigeo.departamento.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ubigeo.provincia.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ubigeo.distrito.toLowerCase().includes(searchTerm.toLowerCase())
    );

  }

  seleccionarIDUbigeo(selectedUbigeoCode: string): void {
    const selectedUbigeo = this.ubigeoOptions.find(ubigeo => ubigeo.codigo === selectedUbigeoCode);
    if (selectedUbigeo) {
      this.lugarNacDisplay = `${selectedUbigeo.departamento} - ${selectedUbigeo.provincia} - ${selectedUbigeo.distrito}`; // Muestra provincia y distrito
      this.local_data_personas.ubigeo = selectedUbigeo.codigo; // Guarda el código del ubigeo
    }
  }

  getUbigeoDisplay(codigo: string | null | undefined): string {
    const ubigeo = this.ubigeoOptions.find(ub => ub.codigo === codigo);
    return ubigeo ? `${ubigeo.departamento} - ${ubigeo.provincia} - ${ubigeo.distrito}` : '';
  }

  formatoNombresApellidos(event: KeyboardEvent): void {
    const key = event.key;
    const isInvalidCharacter = !/^[a-zA-ZÀ-ÿ\s]$/.test(key) && key.length === 1;

    if (isInvalidCharacter) {
        event.preventDefault();
    }
  }

  //Metodo para manejar el pegado
  verificarPegado(event: ClipboardEvent): void {
    const clipboardData = event.clipboardData || (window as any).clipboardData;
    if (clipboardData) {
        const pastedData = clipboardData.getData('text');
        if (!/^[a-zA-ZÀ-ÿ\s]*$/.test(pastedData)) {
            event.preventDefault();
        }
    }
  }

  limpiarFechas(event: KeyboardEvent, modelName: string): void {
    const key = event.key;
    const isDeleteKey = key === 'Backspace' || key === 'Delete';

    const isInvalidCharacter = !isDeleteKey;
    const input = event.target as HTMLInputElement;

    if (isInvalidCharacter) {
        event.preventDefault();
    }

    if (isDeleteKey) {
      input.value = '';
      this[modelName] = '';
    }
  }
  
  registrarPersonal() {
    if(this.local_data_personas.idTipoDocumento && this.local_data_personas.nroDocumento && this.local_data_personas.nombres && 
      this.local_data_personas.apellidoPaterno && this.local_data_personas.apellidoMaterno && this.local_data_personas.fechaNacimiento && 
      this.local_data_personas.idSexo && this.local_data_personas.ciudad && this.local_data_personas.direccion){

    const data = {
       idPersona: this.newidPersonal,
       idTipoDocumento: this.local_data_personas.idTipoDocumento,
       nroDocumento: this.local_data_personas.nroDocumento,
       nombres: this.local_data_personas.nombres,
       apellidoPaterno: this.local_data_personas.apellidoPaterno,
       apellidoMaterno: this.local_data_personas.apellidoMaterno,
       fechaNacimiento: new Date(new Date(this.local_data_personas.fechaNacimiento).setUTCHours(0, 0, 0, 0)).toISOString().slice(0, 19),
       idPais: this.local_data_personas.idPais ? this.local_data_personas.idPais : '',
       ubigeo: this.local_data_personas.ubigeo ? this.local_data_personas.ubigeo : '',
       idSexo: this.local_data_personas.idSexo,
       idEstadoCivil: this.local_data_personas.idEstadoCivil ? this.local_data_personas.idEstadoCivil : '',
       ciudad: this.local_data_personas.ciudad,
       direccion: this.local_data_personas.direccion,
       telefono: this.local_data_personas.telefono ? this.local_data_personas.telefono : '',
       idProfesion: this.local_data_personas.idProfesion ? Number(this.local_data_personas.idProfesion): null,
       ruc: this.local_data_personas.ruc ? this.local_data_personas.ruc : '',
       idTipoSangre: this.local_data_personas.idTipoSangre ? this.local_data_personas.idTipoSangre : '',
       idRegimenPension: this.local_data_personas.idRegimenPension ? this.local_data_personas.idRegimenPension : '',
       notas: this.local_data_personas.notas ? this.local_data_personas.notas : null,
       // imagenUrl: "assets/images/profile/user-4.jpg"
    };

    console.log('data Pers: ', data);
         
      this.PersonalApisService.registrarPersonal(data).subscribe({
        next: (respuesta) => {
          console.log('respuesta: ', respuesta)
          console.log('¡Nuevo Personal Registrado Exitosamente!');
          // this.dialog.closeAll();
          this.dialog.open(PersAgregarConfirmacionComponent);
        },
        error: (error) => {
          console.error('Error al registrar personal: ', error);
        }
      }); 
    }
  }

  actualizarPersonal() {
    if(this.local_data_personas.idPersona && this.local_data_personas.idTipoDocumento && this.local_data_personas.nroDocumento && this.local_data_personas.nombres && 
      this.local_data_personas.apellidoPaterno && this.local_data_personas.apellidoMaterno && this.local_data_personas.fechaNacimiento && 
      this.local_data_personas.idSexo && this.local_data_personas.ciudad && this.local_data_personas.direccion){

    const data = {
      idPersona: this.local_data_personas.idPersona,
      idTipoDocumento: this.local_data_personas.idTipoDocumento,
      nroDocumento: this.local_data_personas.nroDocumento,
      nombres: this.local_data_personas.nombres,
      apellidoPaterno: this.local_data_personas.apellidoPaterno,
      apellidoMaterno: this.local_data_personas.apellidoMaterno,
      fechaNacimiento: new Date(new Date(this.local_data_personas.fechaNacimiento).setUTCHours(0, 0, 0, 0)).toISOString().slice(0, 19),
      idPais: this.local_data_personas.idPais ? this.local_data_personas.idPais : '',
      ubigeo: this.local_data_personas.ubigeo ? this.local_data_personas.ubigeo : '',
      idSexo: this.local_data_personas.idSexo,
      idEstadoCivil: this.local_data_personas.idEstadoCivil ? this.local_data_personas.idEstadoCivil : '',
      ciudad: this.local_data_personas.ciudad,
      direccion: this.local_data_personas.direccion,
      telefono: this.local_data_personas.telefono ? this.local_data_personas.telefono : '',
      idProfesion: this.local_data_personas.idProfesion ? Number(this.local_data_personas.idProfesion): null,
      ruc: this.local_data_personas.ruc ? this.local_data_personas.ruc : '',
      idTipoSangre: this.local_data_personas.idTipoSangre ? this.local_data_personas.idTipoSangre : '',
      idRegimenPension: this.local_data_personas.idRegimenPension ? this.local_data_personas.idRegimenPension : '',
      notas: this.local_data_personas.notas ? this.local_data_personas.notas : null,
      //imagenUrl: "assets/images/profile/user-4.jpg"
    };

    console.log('data Edit: ', data)
  
    //  this.PersonalApisService.actualizarPersonal(this.local_data_personas.idPersona, data).subscribe({
    //    next: (respuesta) => {
    //      console.log('Personal Actualizado!');
    //    },    
    //  });
    } 
  }

  selectFile(event: any): void {
    if (!event.target.files[0] || event.target.files[0].length === 0) {
      return;
    }

    // Obtén el archivo seleccionado
    const file = event.target.files[0];

    const mimeType = event.target.files[0].type;
    if (mimeType.match(/image\/*/) == null) {
      return;
    }
    const reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    reader.onload = (_event) => {
      this.imagePath = reader.result;
      this.nombreImagen = file.name;
      console.log('reader: ', reader);
      console.log('this.local_data.imagePath: ', file.name)
    };
  }

  doAction(): void {
    this.dialogRef.close({ event: this.action }); // Enviamos el evento cuando se cierra el diálogo
  }

  closeDialog(): void {
    this.dialogRef.close();
  }

}
