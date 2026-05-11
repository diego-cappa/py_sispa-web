import { LiveAnnouncer } from '@angular/cdk/a11y';
import { COMMA, ENTER } from '@angular/cdk/keycodes';
import { Component, computed, Inject, inject, model, OnInit, Optional, signal } from '@angular/core';
import { OficinasService } from '../../../services/oficinas.service';
import { SedesService } from '../../../services/sedes.service';
import { DatePipe } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AgregarConfirmacionSedesComponent } from '../agregar-confirmacion-sedes/agregar-confirmacion-sedes.component';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { LocalDataOficinas, Oficina, OficinaUrlById } from '../../../entity/oficinas.interface';

@Component({
  selector: 'app-oficinas-form-modal',
  templateUrl: './oficinas-form-modal.component.html'
})
export class OficinasFormModalComponent implements OnInit {
  readonly separatorKeysCodes: number[] = [ENTER, COMMA];
  readonly currentSede = model('');
  readonly sedes = signal<string[]>([]);
  readonly filteredSedes = computed(() => {
    const currentSede = this.currentSede().toLowerCase();
    return currentSede
      ? this.allSedes.filter(sede => sede.toLowerCase().includes(currentSede))
      : this.allSedes.slice();
  });

  readonly announcer = inject(LiveAnnouncer);
  
  action: string;
  local_data_oficinas: LocalDataOficinas;
  newIdOficina: number;
  OficinasApiService = inject(OficinasService)
  SedesApiServices = inject(SedesService);
  sedeTags: string = '';
  sedesTagsEdit: string = '';
  allSedes: any[] = []; 
  OficinasDependenciaOptions: { idOficina: number; descripcion: string; idOficinaPadre: number | null, }[] = [];
  
  constructor(
    public datePipe: DatePipe,
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<OficinasFormModalComponent>,
     @Optional() @Inject(MAT_DIALOG_DATA) public dataOficinas: LocalDataOficinas,
  ) {
    this.local_data_oficinas = { ...dataOficinas };
    this.action = this.local_data_oficinas.action;
    this.newIdOficina = 0;
  }

  ngOnInit(): void {
    if (this.action === 'Registrar Oficina') {
      // console.log('dataOficinas REGISTRAR: ', this.local_data_oficinas);
      this.cargarIDNewOficina();
      this.cargarOficinasDependencia();
      this.cargarSedes();
    } else if (this.action === 'Actualizar Oficina') {
      // console.log('dataOficinas ACTUALIZAR: ', this.local_data_oficinas);
      this.cargarOficinasDependencia();
      this.cargarSedes();
    } else if (this.action === 'Borrar'){
      // console.log('dataOficinas BORRAR: ', this.local_data_oficinas);
    }
  }

  cargarIDNewOficina(){
    this.OficinasApiService.getNextIdOficina().subscribe(nextIdOfic => {
      this.newIdOficina = parseInt(nextIdOfic, 10); // Guarda el nuevo id como número
    });
  }

  cargarOficinasDependencia (){
    this.OficinasApiService.getAllOficinas().subscribe((OficinasDependencia: Oficina) => {
      // console.log('OficinasDependencia.data: ', OficinasDependencia.data)
      this.OficinasDependenciaOptions = OficinasDependencia.data.map((item: { idOficina: number; descripcion: string; idOficinaPadre: number | null; }) => ({
        idOficina: item.idOficina,
        descripcion: item.descripcion,
        idOficinaPadre: item.idOficinaPadre
      }));
      // console.log('OficinasDependenciaOptions: ', this.OficinasDependenciaOptions);
    });
  }

  cargarSedes(): void {
    console.log('iniciando loadsedes')

    this.SedesApiServices.getAllSedes().subscribe(sedes => {
      // console.log('sedes.data: ,', sedes.data)
      if (Array.isArray(sedes.data)){
      this.allSedes = sedes.data.map((sede: { idSede: any; descripcion: any }) => sede.descripcion );
      // console.log('allSedes: ', this.allSedes);
      // this.allSedes = sedes.data.map((sede: { idSede: any; descripcion: any }) => ({
      //   idSede: sede.idSede,
      //   descripcion: sede.descripcion,
      // }));

        if (this.action === 'Actualizar Oficina') {
          // if (this.local_data_oficinas.Sede) {
          //   this.sedes.update(() => this.local_data_oficinas.Sede.split(',').map((s: string) => s.trim()));
          //   console.log('sedes: ', this.sedes);
          // } else {
          //   console.log('Maneja el caso en que local_data.Sede no esté definido');
          //   this.sedes.update(() => []);
          // }
        } else if (this.action === 'Registrar Oficina') {
          this.sedes.update(() => ['Principal']);
          // this.local_data_oficinas.Sede = 'Principal';
        }
      }else{
        console.log('Error: Sedes No Cargadas')
      }
    }
    );
  }

  registrarOficina() {
    if(this.local_data_oficinas.descripcion && this.local_data_oficinas.idOficinaPadre){
      const data = {
        idOficina: this.newIdOficina,
        descripcion: this.local_data_oficinas.descripcion,
        idOficinaPadre: this.local_data_oficinas.idOficinaPadre ? this.local_data_oficinas.idOficinaPadre : null,
        nivel: 0,
        // sede: this.local_data.Sede
      };

      console.log('data Registrar Oficina: ', data);
          
      // this.OficinasApiService.registrarNewOficina(data).subscribe({
      //   next: (respuesta) => {
      //     console.log('¡Nueva Sede Registrada Exitosamente!');
      //     this.dialog.closeAll();
      //     this.dialog.open(AgregarConfirmacionSedesComponent);  
      //   },   
      // });
    } 
  }

  actualizarOficina() {
    if(this.local_data_oficinas.idOficina && this.local_data_oficinas.descripcion && this.local_data_oficinas.idOficinaPadre){
      const data = {
        idOficina: this.local_data_oficinas.idOficina,
        descripcion: this.local_data_oficinas.descripcion,
        idOficinaPadre: this.local_data_oficinas.idOficinaPadre ? this.local_data_oficinas.idOficinaPadre : null,
        nivel: 0,
      };

      console.log('data Actualizar Oficina: ', data)
    
      // this.OficinasApiService.actualizarOficina(this.local_data_oficinas.idOficina, data).subscribe({
      //   next: (respuesta) => {
      //     console.log('¡Oficina Actualizada!');
      //   },      
      // }); 
    }
  }

  isSedeValid(): boolean {
    return this.sedes().length > 0; // Devuelve true si hay al menos una sede
  }

  //Tags
  selected(event: MatAutocompleteSelectedEvent): void {
    this.sedes.update(sedes => {
      const newSedes = [...sedes, event.option.viewValue];
      // this.local_data_oficinas.Sede = newSedes.join(', ');
      this.currentSede.set('');
      event.option.deselect();
      return newSedes;
    });
  }

  remove(sede: string): void {
    this.sedes.update(sedes => {
      const index = sedes.indexOf(sede);
      if (index < 0) {
        return sedes;
      }

      sedes.splice(index, 1);
      // this.local_data_oficinas.Sede = sedes.join(', ');
      return [...sedes];
    });
  }

  doAction(): void {
    this.dialogRef.close({ event: this.action });
  }

  closeDialog(): void {
    this.dialogRef.close();
  }
}
