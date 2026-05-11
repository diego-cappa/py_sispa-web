import { Component } from "@angular/core";
import { CoreService } from "../../core/services/core.service";
import { FormGroup, FormControl, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../../core/services/auth.service";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  options = this.settings.getOptions();

  constructor(private settings: CoreService, private router: Router, private authService: AuthService) {
    authService.autoSignIn()
  }

  form = new FormGroup({
    uname: new FormControl('', [Validators.required, Validators.minLength(6)]),
    password: new FormControl('', [Validators.required]),
  });

  get f() {
    return this.form.controls;
  }

  submit() {
  console.log(this.form.value);
 // console.log('Funciona Good!')
    if(this.form.valid){
      this.authService.login(this.form.value.uname as string, this.form.value.password as string)
    //  this.router.navigate(['/productosMenu/productos']);
    }
  }

    // login(){
    //   if(this.loginForm.valid){
    //     this.authService.login(this.loginForm.value.email as string);
    //   }
    // }
}
