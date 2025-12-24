import { Component } from '@angular/core';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {FormsModule, NgForm, ReactiveFormsModule} from '@angular/forms';
import {MatButton} from '@angular/material/button';
import {ApiService} from '../share/api.service';
import {SigningData} from '../share/model';
import {Router} from '@angular/router';

@Component({
  selector: 'app-signup.component',
  imports: [
    MatFormField,
    MatLabel,
    ReactiveFormsModule,
    MatInput,
    MatButton,
    FormsModule,
  ],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {

  constructor(private apiService: ApiService,   private router: Router) {
  }

  save(form: NgForm) {
    if (form.invalid) return;

    const user: SigningData = {
      email: form.value.email,
      firstName: form.value.firstName,
      lastName: form.value.lastName,
      password: form.value.password
    };

    this.apiService.signing(user).subscribe({
      next: res => {
        console.log('Account created', res);
        this.router.navigate(['/employees']).then(r =>console.log(r) )
      },
      error: err => {
        console.error('Signup error', err);
      }
    });
  }

}
