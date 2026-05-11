import { Component, Inject, inject, OnInit, Optional } from '@angular/core';
import { OficinasService } from '../../../services/oficinas.service';
import { SedesService } from '../../../services/sedes.service';
import { DatePipe } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AgregarConfirmacionSedesComponent } from '../agregar-confirmacion-sedes/agregar-confirmacion-sedes.component';
import { LocalDataSedes, SedeUrlById } from '../../../entity/sedes.interface';

@Component({
  selector: 'app-sedes-form-modal',
  templateUrl: './sedes-form-modal.component.html'
})
export class SedesFormModalComponent implements OnInit {
    action: string;
    local_data_sedes: LocalDataSedes;
    newidSede: number;
    SedesApiServices = inject(SedesService);
    // SedeUrlEditar!: SedeUrlById;
 
    constructor(
      public datePipe: DatePipe,
      private dialog: MatDialog,
      public dialogRef: MatDialogRef<SedesFormModalComponent>,
      @Optional() @Inject(MAT_DIALOG_DATA) public dataSede: LocalDataSedes,
    ) {
      this.local_data_sedes = { ...dataSede };
      this.action = this.local_data_sedes.action;
      this.newidSede = 0;
    }
  
    ngOnInit() {
      if (this.action === 'Registrar Sede') {
        this.cargarIDNewSede();  
        // console.log('dataSede REGISTRAR: ', this.local_data_sedes)
      } else if (this.action === 'Actualizar Sede') {
        // console.log('dataSede ACTUALIZAR: ', this.local_data_sedes)
      } else if (this.action === 'Borrar'){
        // console.log('dataSede BORRAR: ', this.local_data_sedes)
      }
    }

    cargarIDNewSede(){
      this.SedesApiServices.getNextIdSede().subscribe(nextIdSede => {
        this.newidSede = parseInt(nextIdSede, 10);
      });
    }

    registrarSede() {
      if(this.local_data_sedes.descripcion && this.local_data_sedes.direccion && this.local_data_sedes.idTipoSede){
        const data = {
          idSede: this.newidSede,
          descripcion: this.local_data_sedes.descripcion,
          direccion: this.local_data_sedes.direccion,
          idTipoSede: this.local_data_sedes.idTipoSede,
        };
        
        console.log('data Registrar Sede: ', data);
            
        // this.SedesApiServices.registrarNewSede(data).subscribe({
        //   next: (respuesta) => {
        //     console.log('¡Nueva Sede Registrada Exitosamente!');
        //     this.dialog.closeAll();
        //     this.dialog.open(AgregarConfirmacionSedesComponent);
        //   },   
        // });
      }
    }
  
    actualizarSede() {
      if(this.local_data_sedes.idSede && this.local_data_sedes.descripcion && this.local_data_sedes.direccion && this.local_data_sedes.idTipoSede){
        const data = {
          idSede: this.local_data_sedes.idSede,
          descripcion: this.local_data_sedes.descripcion,
          direccion: this.local_data_sedes.direccion,
          idTipoSede: this.local_data_sedes.idTipoSede,
        };
    
        console.log('data Actualizar Sede: ', data)
      
        // this.SedesApiServices.actualizarSede(this.local_data_sedes.idSede, data).subscribe({
        //   next: (respuesta) => {
        //     console.log('¡Sede Actualizada!');
        //     this.dialog.closeAll();
        //     this.dialog.open(AgregarConfirmacionSedesComponent); 
        //   },            
        // }); 
      }
    }
  
    doAction(): void {
      this.dialogRef.close({ event: this.action });
    }
  
    closeDialog(): void {
      this.dialogRef.close();
    }
}
