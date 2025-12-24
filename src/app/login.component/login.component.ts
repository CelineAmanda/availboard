import { Component } from '@angular/core';
import {MatButton} from '@angular/material/button';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {FormsModule, NgForm, ReactiveFormsModule} from '@angular/forms';
import {MatCard} from '@angular/material/card';
import {LoginData} from '../share/model';
import {ApiService} from '../share/api.service';
import {Router} from '@angular/router';


@Component({
  selector: 'app-login.component',
  imports: [
    MatButton,
    MatFormField,
    MatLabel,
    MatInput,
    ReactiveFormsModule,
    MatCard,
    FormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  constructor(private api : ApiService, private router: Router) {
  }

  login(form: NgForm) {
    if(form.invalid) return;

    const credentials : LoginData = {
      email: form.value.email,
      password : form.value.password
    }
    this.api.login(credentials).subscribe(
      {
        next: user => {
          console.log(user);
          localStorage.setItem('token', user.token);
          this.router.navigate(['/employees']).then(r =>console.log(r) )
        },
        error: err => {
          console.error('error while login',err)
        }
      }
    )

  }
}
