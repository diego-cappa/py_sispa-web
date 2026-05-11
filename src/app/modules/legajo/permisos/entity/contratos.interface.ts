export interface Contratos {
    statusCode: number,
    success: boolean,
    message: string;
    errors: string | null;
    data: Array<
       {
        idContrato: number,
        idPersona: number,
        idOficina: number,
        idSede: number,
        nroTarjeta: string,
        idCargo: number,
        documentoInicio: string,
        fechaInicio: Date | string,
        idDocumentoInicio: string | null,
        idSedeAdicional?: number | null,
        notas?: string,
        documentoCese?: string | null,
        fechaCese?: Date | string | null,
        idDocumentoCese?: string | null,
        remuneracion?: number | null,
        vigente?: boolean,
        usuarioCreacion?: string | null,
        fechaCreacion: Date | string,
        hostCreacion: string,
        usuarioModifica?: string | null,
        fechaModifica?: Date | null,
        hostModifica?: string | null,
       }
    >
}

export interface ContratosModificado {
  data: Array<
    {
      idContrato: number,
      idPersona: number,
      idOficina: number,
      idSede: number,
      nroTarjeta: string,
      idCargo: number,
      documentoInicio: string,
      fechaInicio: Date | string | null,
      idDocumentoInicio: string | null,
      idSedeAdicional?: number | null,
      notas?: string,
      documentoCese?: string | null,
      fechaCese?: Date | string | null,
      idDocumentoCese?: string | null,
      remuneracion?: number | null,
      vigente?: boolean,
      usuarioCreacion?: string | null,
      fechaCreacion: Date | string,
      hostCreacion: string,
      usuarioModifica?: string | null,
      fechaModifica?: Date | null,
      hostModifica?: string | null,
      //Datos Extras//
      nombres?: string,
      apellidoPaterno?: string,
      apellidoMaterno?: string,
      idTipoDocumento?: string,
      nroDocumento?: string,
      telefono?: string,
      oficinaNombre?: string | null,
      areaProyecto?: string | null,
    }
  >
}

export interface ContratoUrlById {
  statusCode: number,
  success: boolean,
  message: string;
  errors: string | null;
  data: {
      idContrato: number,
      idPersona: number,
      idOficina: number,
      idSede: number,
      nroTarjeta: string,
      idCargo: number,
      documentoInicio: string,
      fechaInicio: Date | string,
      idDocumentoInicio: string | null,
      idSedeAdicional?: number | null,
      notas?: string,
      documentoCese?: string | null,
      fechaCese?: Date | string | null,
      idDocumentoCese?: string | null,
      remuneracion?: number | null,
      vigente?: boolean,
      usuarioCreacion?: string | null,
      fechaCreacion: Date | string ,
      hostCreacion: string,
      usuarioModifica?: string | null,
      fechaModifica?: Date | null,
      hostModifica?: string | null,
     }
}

export interface ContratoPostPut {
    idContrato: number,
    idPersona: number,
    idOficina: number | null,
    idSede: number | null,
    nroTarjeta?: string,
    idCargo: number | null,
    documentoInicio: string | null,
    fechaInicio: Date | string,
    idDocumentoInicio: string | null,
    idSedeAdicional?: number | null,
    notas?: string,
    documentoCese?: string | null,
    fechaCese?: Date | string | null,
    idDocumentoCese?: string | null,
    remuneracion?: number | null,
    vigente?: boolean,
  }

export interface LocalDataContratos {
    action: string;
    idContrato?: number,
    idPersona?: number,
    idOficina?: number,
    idSede?: number,
    nroTarjeta?: string,
    idCargo?: number,
    documentoInicio?: string,
    fechaInicio?: Date | string | null,
    idDocumentoInicio?: string | null,
    idSedeAdicional?: number | null,
    notas?: string,
    documentoCese?: string | null,
    fechaCese?: Date | string | null,
    idDocumentoCese?: string | null,
    remuneracion?: number | null,
    vigente?: boolean,
    usuarioCreacion?: string | null,
    fechaCreacion?: Date | string,
    hostCreacion?: string,
    usuarioModifica?: string | null,
    fechaModifica?: Date | null,
    hostModifica?: string | null,
    //Datos Extras//
    nombres?: string,
    apellidoPaterno?: string,
    apellidoMaterno?: string,
    idTipoDocumento?: string,
    nroDocumento?: string,
    telefono?: string,
    oficinaNombre?: string | null,
    areaProyecto?: string | null,
  }
