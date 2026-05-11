import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { catchError, map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  urlComments = environment.baseApiUrl + environment.endPoints.comments;

  // urlContratos = environment.baseApiUrl + environment.endPoints.contratos;
 
  constructor(private httpCliente: HttpClient) { }

  public getAllComments(){
    console.log('urlComments: ', this.urlComments);
    return this.httpCliente.get(this.urlComments);
  }



}
