import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Personal } from '../models/personal.model';

@Injectable({
  providedIn: 'root'
})
export class PersonalService {

  // BehaviorSubject: almacena estado reactivo en memoria
  private personalSubject = new BehaviorSubject<Personal[]>([]);
  personal$: Observable<Personal[]> = this.personalSubject.asObservable();

 /* private lista: Personal[] = []; */
  private lista: Personal[] = [
    {
      id: 1,
      documento: '12345678',
      nombres: 'Diego Joaquin',
      apellidos: 'Lopez Pérez',
      direccion: 'Av. Principal 5378 siempre viva',
      email: 'juan.camaron_13@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 2,
      documento: '08130674',
      nombres: 'Franklin Silvestre',
      apellidos: 'Cappa Ticona',
      direccion: 'Av. Principal los cipreces 513',
      email: 'f.cappa_ticona@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Sucursal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 3,
      documento: '12984312',
      nombres: 'Juan Pérez',
      apellidos: 'Machaca Ticona',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'RRHH',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 4,
      documento: '00662288',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'RRHH',
      sede: 'Sucursal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 5,
      documento: '71983281',
      nombres: 'Diego Joaquin',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '944477032',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 6,
      documento: '15739859',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'RRHH',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 7,
      documento: '84721963',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'RRHH',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 8,
      documento: '41256789',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'RRHH',
      sede: 'Sucursal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 9,
      documento: '38697124',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Sucursal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 10,
      documento: '28164237',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Sucursal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 11,
      documento: '37192468',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 12,
      documento: '49162714',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 13,
      documento: '41415852',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 14,
      documento: '47965852',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 15,
      documento: '25474163',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 16,
      documento: '63749614',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 17,
      documento: '69851447',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 18,
      documento: '78458923',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 19,
      documento: '23564578',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    },
    {
      id: 20,
      documento: '12457889',
      nombres: 'Juan Pérez',
      apellidos: 'Cappa Machaca',
      direccion: 'Av. Principal los ficus 123',
      email: 'correo_autogenerado123@email.com',
      fechaNacimiento: '1990-05-10',
      celular: '999999999',
      area: 'TI',
      sede: 'Principal',
      tipoPersonal: 'CAS',
      modalidadContrato: 'Tiempo Completo',
      fechaIngreso: '2023-01-01',
      fechaFinContrato: '2025-12-31',
      estado: true,
      fotografiaUrl: ''
    }
  ];

  constructor() {
  this.personalSubject.next(this.lista);
}


add(personal: Personal): void {

  personal.id = this.lista.length > 0
    ? Math.max(...this.lista.map(p => p.id)) + 1
    : 1;

  personal.estado = true;
    this.lista = [...this.lista, personal];
    this.personalSubject.next(this.lista);

}

update(personal: Personal): void {

  this.lista = this.lista.map(p =>
    p.id === personal.id ? personal : p
  );

  this.personalSubject.next(this.lista);
}

delete(id: number): void {
  this.lista = this.lista.map(p =>
    p.id === id ? { ...p, estado: false } : p
  );

  this.personalSubject.next(this.lista);
}
}
