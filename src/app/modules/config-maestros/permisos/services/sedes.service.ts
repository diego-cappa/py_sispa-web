import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { catchError, map, Observable, of } from 'rxjs';
import { PostPutSede, Sedes, SedeUrlById } from '../entity/sedes.interface';

@Injectable({
  providedIn: 'root'
})
export class SedesService {

  //ID para elegir 1 Sede

  idSedeElegida!: number;

  //Api General Oficinas

  // urlSedesApi = environment.baseApiUrl + environment.endPoints.sedes;
  urlSedesApi = environment.baseApiUrlV1 + environment.endPoints.maestros + environment.endPoints.sedes;

  constructor(private httpClient: HttpClient) { }

   /* Apis Url De Sedes */

   public getAllSedes(): Observable<Sedes>{
    // console.log('urlSedes: ', this.urlSedesApi);
    return this.httpClient.get<Sedes>(this.urlSedesApi);
  }

  public getNextIdSede(): Observable<string> {
    return this.httpClient.get<Sedes>(this.urlSedesApi).pipe(
      map(sede => {
        // Extraer los ids, convertir a números y encontrar el máximo
        const ids = sede.data.map(s => s.idSede);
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


  public registrarNewSede(data: PostPutSede):Observable<PostPutSede>{
    return this.httpClient.post<PostPutSede>(this.urlSedesApi, data);
  }

  public setSedeElegida(id: number){
    this.idSedeElegida = id;
  }

  public getSedeElegida(){
      return this.idSedeElegida;
  } 

  public getSedeById(id: number):Observable<SedeUrlById>{
    return this.httpClient.get<SedeUrlById>(this.urlSedesApi+ '/' +id);
  }

  public getSedeByTipoSede(idTipoSede: number):Observable<any[]>{
    return this.httpClient.get<any[]>(this.urlSedesApi+ '?idTipoSede=' +idTipoSede);
  }

  // public getSedeById(id: ):Observable<Sede[]>{
  //   return this.httpClient.get<Sede[]>(this.urlSedesApi+ '?id=' +id);
  // }

  public actualizarSede(id:number, data: PostPutSede): Observable<PostPutSede>{
    return this.httpClient.put<PostPutSede>(`${this.urlSedesApi}/${id}`, data);
  }

  public borrarSede(id: number): Observable<SedeUrlById>{
    return this.httpClient.delete<SedeUrlById>(this.urlSedesApi+`/${id}`)
  }

}
