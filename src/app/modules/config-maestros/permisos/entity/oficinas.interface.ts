export interface Oficina {
    statusCode: number,
    success: boolean,
    message: string;
    errors: string | null;
    data: Array<
       {
        idOficina: number; 
        descripcion: string;
        idOficinaPadre: number | null;
        nivel: number;
        fechaCreacion: Date | string | null;
      }
    >
}

export interface OficinaUrlById {
  statusCode: number,
  success: boolean,
  message: string;
  errors: string | null;
  data: {
      idOficina: number; 
      descripcion: string;
      idOficinaPadre: number | null;
      nivel: number;
      fechaCreacion: Date | string | null;
    };
}

export interface OficinaPostPut {
  idOficina: number | string; 
  descripcion: string;
  idOficinaPadre: number | null;
  nivel: number;
}

export interface LocalDataOficinas {
  action: string;
  idOficina?: number; 
  descripcion?: string;
  idOficinaPadre?: number | null;
  nivel?: number;
  fechaCreacion?: Date | string | null;
}