import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { catchError, map, Observable, of } from 'rxjs';
import { Oficina, OficinaPostPut, OficinaUrlById } from '../entity/oficinas.interface';

@Injectable({
  providedIn: 'root'
})
export class OficinasService {

  //ID para elegir 1 Oficina

  idOficinaElegida!: number;

  //Api General Oficinas

  // urlOficinasApi = environment.baseApiUrl + environment.endPoints.oficinas;

  urlOficinasApi = environment.baseApiUrlV1 + environment.endPoints.maestros + environment.endPoints.oficinas;

  constructor(private httpClient: HttpClient) { }

  /* Apis Generales De Oficinas */

  public getAllOficinas(): Observable<Oficina>{
    // console.log('urlOficinas: ', this.urlOficinasApi);
    return this.httpClient.get<Oficina>(this.urlOficinasApi);
  }

  

  public getNextIdOficina(): Observable<string> {
    return this.httpClient.get<Oficina>(this.urlOficinasApi).pipe(
      map(oficinas => {
        // Extraer los ids, convertir a números y encontrar el máximo
        const ids = oficinas.data.map(o => o.idOficina);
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

  public registrarNewOficina(data: OficinaPostPut):Observable<OficinaPostPut>{
    return this.httpClient.post<OficinaPostPut>(this.urlOficinasApi, data);
  }

  public setOficinaElegida(id: number){
    this.idOficinaElegida = id;
  }

  public getOficinaElegida(){
      return this.idOficinaElegida;
  } 

  public getOficinaById(id: number):Observable<OficinaUrlById>{
    return this.httpClient.get<OficinaUrlById>(this.urlOficinasApi+ '/' +id);
  }

  public actualizarOficina(id:number, data: OficinaPostPut): Observable<OficinaPostPut>{
    return this.httpClient.put<OficinaPostPut>(`${this.urlOficinasApi}/${id}`, data);
  }

  public borrarOficina(id: number): Observable<OficinaUrlById>{
    return this.httpClient.delete<OficinaUrlById>(this.urlOficinasApi+`/${id}`)
  }
}
