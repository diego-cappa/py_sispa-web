import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { catchError, map, Observable, of } from 'rxjs';
import { ContratoPostPut, Contratos, ContratoUrlById } from '../entity/contratos.interface';

@Injectable({
  providedIn: 'root'
})
export class ContratosService {

  //ID para elegir 1 Contrato
  
  idContratoElegido!: number;
  //Apis Maestras para el Formulario Personal

  urlCargos = environment.baseApiUrlV1 + environment.endPoints.maestros + environment.endPoints.cargos;

  //Api General Contratos
  // urlContratosApi = environment.baseApiUrl + environment.endPoints.contratos;

  urlContratosApi = environment.baseApiUrlV1 + environment.endPoints.legajos + environment.endPoints.contratos;

  constructor(private httpClient: HttpClient) { }

  //Apis Maestro para campos del Formulario

  public getCargos(){
    // console.log('urlCargos: ', this.urlCargos);
    return this.httpClient.get(this.urlCargos);
  }

  /* Apis Url de Contratos */

  public getAllContratos(): Observable<Contratos>{
    // console.log('urlContratos: ', this.urlContratosApi);
    return this.httpClient.get<Contratos>(this.urlContratosApi);
  }

  public getNextIdContratos(): Observable<string> {
    return this.httpClient.get<Contratos>(this.urlContratosApi).pipe(
      map(contratos => {
        // Extraer los ids, convertir a números y encontrar el máximo
         const ids = contratos.data.map(c => c.idContrato);
        const maxId = Math.max(...ids);
        // Retornar el siguiente id como string
        if(ids.length === 0){
          return (0 + 1).toString();
        }else{
          return (maxId + 1).toString();
        }
      }),

      catchError(error => {
        console.error('Error al obtener el siguiente ID:', error);
        return of("1"); // En caso de error, regresamos "1" como default
      })
    );
  }

  public registrarNewContrato(data: ContratoPostPut):Observable<ContratoPostPut>{
    return this.httpClient.post<ContratoPostPut>(this.urlContratosApi, data);
  }

  public setContratoElegido(contrato: number){
    this.idContratoElegido = contrato;
  }

  public getContratoElegido(){
      return this.idContratoElegido;
  } 

  public getContratoById(id: number):Observable<ContratoUrlById>{
    return this.httpClient.get<ContratoUrlById>(this.urlContratosApi+ '/' +id);
    // return this.httpClient.get<Contratos[]>(this.urlContratosApi+ '?id=' +id);
  }

  public actualizarContrato(id:number, data: ContratoPostPut): Observable<ContratoPostPut>{
    return this.httpClient.put<ContratoPostPut>(`${this.urlContratosApi}/${id}`, data);
  }

  public borrarContrato(id: number): Observable<ContratoUrlById>{
    return this.httpClient.delete<ContratoUrlById>(this.urlContratosApi+`/${id}`)
  }

}
