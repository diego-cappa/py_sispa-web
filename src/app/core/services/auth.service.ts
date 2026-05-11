import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  public isAuth = new BehaviorSubject<boolean>(false);

  constructor(private router: Router) {}
  

  login(usuario: string, password: string){
    if(usuario === 'AdminPro' && password === '123') {
      localStorage.setItem('usuario', usuario);
      localStorage.setItem('password', password);
  
      this.isAuth.next(true);
      this.router.navigate(['/inicio/dashboard']);
    }else{
      console.log('ERROR ALERT!')
    }
  
  }

  signOut(){
    localStorage.removeItem('password');
    localStorage.removeItem('usuario');

    this.isAuth.next(false);
    this.router.navigate(['']);
  }

  autoSignIn() {
    if(localStorage.getItem('usuario') && localStorage.getItem('password')){
      this.isAuth.next(true);
      console.log('Si esta Logeado')
      this.router.navigate(['inicio/dashboard']);
    }else{
      this.router.navigate(['/index/IniciarSesion']);
      console.log('No esta Logeado')
    }
  }

  autoSignInPages() {
    if(localStorage.getItem('usuario') && localStorage.getItem('password')){
      this.isAuth.next(true);
      console.log('Si esta Logeado')
    }else{
      this.router.navigate(['/index/IniciarSesion']);
      console.log('No esta Logeado')
    }
  }

}
