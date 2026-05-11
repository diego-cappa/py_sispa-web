export interface Personal {
    statusCode: number,
    success: boolean,
    message: string;
    errors: string | null;
    data: Array<
       {
        idPersona: number; 
        idTipoDocumento: string;
        nroDocumento: string;
        nombres: string;
        apellidoPaterno: string;
        apellidoMaterno: string;
        fechaNacimiento: Date | string ;
        idPais: string;
        ubigeo: string | null;
        idSexo: string;
        idEstadoCivil: string;
        ciudad: string | null;
        direccion: string;
        telefono: string;
        idProfesion?: number | null;
        ruc: string;
        idTipoSangre: string | null;
        idRegimenPension: string | null;
        notas?: string | null;
        activo: boolean;
        usuarioCreacion: string;
        fechaCreacion: Date | string;
        hostCreacion: string;
        usuarioModifica: string | null;
        fechaModifica: Date | string | null;
        hostModifica: string | null;
      }
    >
}

export interface PersonalUrlById {
  statusCode: number,
  success: boolean,
  message: string;
  errors: string | null;
  data: {
      idPersona: number; 
      idTipoDocumento: string;
      nroDocumento: string;
      nombres: string;
      apellidoPaterno: string;
      apellidoMaterno: string;
      fechaNacimiento: Date | string ;
      idPais: string;
      ubigeo: string | null;
      idSexo: string;
      idEstadoCivil: string;
      ciudad: string | null;
      direccion: string;
      telefono: string;
      idProfesion?: number | null;
      ruc: string;
      idTipoSangre: string | null;
      idRegimenPension: string | null;
      notas?: string | null;
      activo: boolean;
      usuarioCreacion: string;
      fechaCreacion: Date | string;
      hostCreacion: string;
      usuarioModifica: string | null;
      fechaModifica: Date | string | null;
      hostModifica: string | null;
    }
}

export interface PostPutPersonal {
    idPersona: number; 
    idTipoDocumento: string;
    nroDocumento: string;
    nombres: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    fechaNacimiento: Date | string;
    idPais: string;
    ubigeo: string | null;
    idSexo: string;
    idEstadoCivil: string;
    ciudad: string | null;
    direccion: string;
    telefono: string;
    idProfesion?: number | null;
    ruc: string;
    idTipoSangre: string | null;
    idRegimenPension: string | null;
    notas?: string | null;
  }

  export interface LocalDataPersonal {
    action: string;
    idPersona?: number; 
    idTipoDocumento?: string;
    nroDocumento?: string;
    nombres?: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
    fechaNacimiento?: Date | string ;
    idPais?: string;
    ubigeo?: string | null;
    idSexo?: string;
    idEstadoCivil?: string;
    ciudad?: string | null;
    direccion?: string;
    telefono?: string;
    idProfesion?: number | null;
    ruc?: string;
    idTipoSangre?: string | null;
    idRegimenPension?: string | null;
    notas?: string | null;
    activo?: boolean;
    usuarioCreacion?: string;
    fechaCreacion?: Date | string;
    hostCreacion?: string;
    usuarioModifica?: string | null;
    fechaModifica?: Date | string | null;
    hostModifica?: string | null;
  }

// Id Persona es Long