import { Routes } from '@angular/router';
import {EmployeeComponent} from './employee.component/employee.component';
import {SignupComponent} from './signup.component/signup.component';
import {LoginComponent} from './login.component/login.component';


export const routes: Routes = [
  { path: '', component:LoginComponent, pathMatch: 'full' },
  {path:'login',component:LoginComponent, pathMatch: 'full' },
  {path:'signing' , component: SignupComponent, pathMatch: 'full'},
  { path: 'employees', component: EmployeeComponent },
];

