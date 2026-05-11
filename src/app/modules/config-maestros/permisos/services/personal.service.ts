import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { Personal, PersonalUrlById, PostPutPersonal } from '../entity/personal.interface';
import { Contratos } from '../../../legajo/permisos/entity/contratos.interface';

@Injectable({
  providedIn: 'root'
})
export class PersonalService {

    //ID para elegir 1 Persona

    idPersElegido!: number;

    //Apis Maestras para el Formulario Personal

    urlPersSexo = environment.baseApiUrlV1 + environment.endPoints.maestros + environment.endPoints.sexo;
    urlPersTipoSangre = environment.baseApiUrlV1 + environment.endPoints.maestros + environment.endPoints.tipoSangre;
    urlPersTipoDoc = environment.baseApiUrlV1 + environment.endPoints.maestros + environment.endPoints.tipoDocumento;
    urlPersEstadCiv = environment.baseApiUrlV1 + environment.endPoints.maestros + environment.endPoints.estadoCivil;
    urlPersRegPens = environment.baseApiUrlV1 + environment.endPoints.maestros + environment.endPoints.regimenPension;
    urlPersUbigeos = environment.baseApiUrlV1 + environment.endPoints.maestros + environment.endPoints.ubigeos;
  
    //Apis Generales de Personal

    // urlPersonalTemporal = environment.baseApiUrl + environment.endPoints.personal;
    urlPersonalApi = environment.baseApiUrlV1 + environment.endPoints.maestros + environment.endPoints.personas;

  constructor(private httpClient: HttpClient) {}

  // private isPersonal(data: Personal) { 
  //   return (
  //     console.log('typeof data.success: ', typeof data.success),
  //       typeof data.statusCode === 'number' &&
  //       typeof data.success === 'boolean' &&
  //       typeof data.message === 'string' &&
  //       Array.isArray(data.data) &&
  //       data.data.every((item: { idPersona: number; fechaNacimiento: any; usuarioModifica: any }) => {
  //         // Agregar un console.log para mostrar el tipo de item.fechaNacimiento
  //         console.log('typeof item.usuarioModifica: ', typeof item.usuarioModifica);

  //         return (
  //             typeof item.idPersona === 'number' &&
  //              typeof item.fechaNacimiento === 'string' 
  //             // item.fechaNacimiento instanceof Date
  //         );
  //     })
        
  //   );
  // }
  
  /* Apis Url de Personal */

    //Apis Maestro para campos del Formulario

    public getTipoDocumento(){
      // console.log('urlPersTipoDoc: ', this.urlPersTipoDoc);
      return this.httpClient.get(this.urlPersTipoDoc);
    }

    public getSexos(){
      // console.log('urlPersSexo: ', this.urlPersSexo);
      return this.httpClient.get(this.urlPersSexo);
    }

    public getTipoSangre(){
      // console.log('urlPersSexo: ', this.urlPersTipoSangre);
      return this.httpClient.get(this.urlPersTipoSangre);
    }

    public getEstadoCivil(){
      // console.log('urlPersEstCivil: ', this.urlPersEstadCiv);
      return this.httpClient.get(this.urlPersEstadCiv);
    }

    public getRegimenPensiones(){
      // console.log('urlPersRegPens: ', this.urlPersRegPens);
      return this.httpClient.get(this.urlPersRegPens);
    }

    public getUbigeos(){
      // console.log('urlPersUbigeos: ', this.urlPersUbigeos);
      return this.httpClient.get(this.urlPersUbigeos);
    };

    

    //Apis Generales Personal
  
    // public getAllPersonal(): Observable<Personal>{
    //   console.log('urlPersonalApi: ', this.urlPersonalApi);
    //   return this.httpClient.get<Personal>(this.urlPersonalApi).pipe(tap(response => {
    //     if (this.isPersonal(response)) {
    //         console.log('Datos Correctos la Interfaz es Correcta!')
    //     } else {
    //         console.error('Datos no válidos:', response);
    //     }
    //   })
    // );

    // }

    public getAllPersonal(): Observable<Personal>{
      // console.log('urlPersonalApi: ', this.urlPersonalApi);
      return this.httpClient.get<Personal>(this.urlPersonalApi);
    }

    public getNextId(): Observable<string> {
        return this.httpClient.get<Personal>(this.urlPersonalApi).pipe(
          map(personal => {
            // Extraer los ids, convertir a números y encontrar el máximo
             const ids = personal.data.map(p => p.idPersona);
            const maxId = Math.max(...ids);
            // Retornar el siguiente id como string
            return (maxId + 1).toString();
          }),
          catchError(error => {
            console.error('Error al obtener el siguiente ID:', error);
            return of("1"); // En caso de error, regresamos "1" como default
          })
        );
      }
  
     public registrarPersonal(data: PostPutPersonal):Observable<PostPutPersonal>{
      return this.httpClient.post<PostPutPersonal>(this.urlPersonalApi, data);
     }
  
     public setPersonalElegido(idpersona: number){
       this.idPersElegido = idpersona;
     }
  
     public getPersonalElegido(){
         return this.idPersElegido;
     } 
  
     public getPersonalById(id: number):Observable<PersonalUrlById>{
       return this.httpClient.get<PersonalUrlById>(this.urlPersonalApi+ '/' +id);
     }
  
     public actualizarPersonal(id:number, data: PostPutPersonal): Observable<PostPutPersonal>{
       return this.httpClient.put<PostPutPersonal>(`${this.urlPersonalApi}/${id}`, data);
     }
  
     public borrarPersonal(id: number): Observable<PersonalUrlById>{
       return this.httpClient.delete<PersonalUrlById>(this.urlPersonalApi+`/${id}`)
     }
}
