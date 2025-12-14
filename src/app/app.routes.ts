import { Routes } from '@angular/router';
import {HomeComponent} from './home.component/home.component';
import {RoomComponent} from './room.component/room.component';
import {EmployeeComponent} from './employee.component/employee.component';


export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'rooms', component: RoomComponent },
  { path: 'employees', component: EmployeeComponent },
];

