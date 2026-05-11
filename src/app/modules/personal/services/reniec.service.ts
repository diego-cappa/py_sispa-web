import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface ReniecResponse {
  dni: string;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReniecService {

  private token = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6ImRpZWdvLmNhcHBhLmRqQGdtYWlsLmNvbSJ9.JoRtUtkCDur5tKme-BNbwv3a8oyrLtKapEg-P_NS_IY';

  constructor(private http: HttpClient) {}

  buscarDni(dni: string): Observable<ReniecResponse> {

    const url = `https://dniruc.apisperu.com/api/v1/dni/${dni}?token=${this.token}`;

    return this.http.get<ReniecResponse>(url);
  }
  //agregue un nuevo metodo para no romper lo que ya tenia
  ping(): Observable<any> {
  const url = `https://dniruc.apisperu.com/api/v1/dni/00000000?token=${this.token}`;
  return this.http.get(url);
}
}