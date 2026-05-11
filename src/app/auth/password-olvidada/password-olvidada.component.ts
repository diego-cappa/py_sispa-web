import { Component } from '@angular/core';
import { CoreService } from '../../core/services/core.service';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-password-olvidada',
  templateUrl: './password-olvidada.component.html',
})
export class PasswordOlvidadaComponent {
  options = this.settings.getOptions;

  constructor(private settings: CoreService, private router: Router) {}

  form = new FormGroup({
    email: new FormControl('', [Validators.required]),
  });

  get f() {
    return this.form.controls;
  }

  submit() {
    // console.log(this.form.value);
    this.router.navigate(['/dashboards/dashboard1']);
  }

}
