export interface Sedes {
    statusCode: number,
    success: boolean,
    message: string;
    errors: string | null;
    data: Array<
       {
        idSede: number; 
        descripcion: string;
        direccion: string;
        idTipoSede: number;
        fechaCreacion: Date | string | null;
      } 
    > 
}

export interface SedeUrlById {
  statusCode: number,
  success: boolean,
  message: string;
  errors: string | null;
  data: {
      idSede: number; 
      descripcion: string;
      direccion: string;
      idTipoSede: number;
      fechaCreacion: Date | string | null;
    };
}

export interface PostPutSede {
    idSede: number; 
    descripcion: string;
    direccion: string;
    idTipoSede: number;
}

export interface LocalDataSedes {
  action: string;
  idSede?: number; 
  descripcion?: string;
  direccion?: string;
  idTipoSede?: number;
  fechaCreacion?: Date | string | null;
}