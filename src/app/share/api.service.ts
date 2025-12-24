import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Employee, LoginData, SigningData, User} from './model';
import {newEmployeeData} from '../employee.component/employee.component';

@Injectable({
  providedIn:'root'
})
export class ApiService{
   private backendUrl = 'http://localhost:443/availBoard'

  constructor(private http: HttpClient) {
  }

  createEmployee(emp: newEmployeeData): Observable<Employee> {
    const fd = new FormData();
    fd.append('firstName', emp.firstName);
    fd.append('lastName', emp.lastName);
    fd.append('email', emp.email);
    fd.append('room',emp.room)
    fd.append('status',emp.status)
    fd.append('phone',emp.phone)
    if (emp.picture) fd.append('picture', emp.picture);
      return this.http.post<Employee>(`${this.backendUrl}/employees/add`, fd);
  }


  getEmployees():Observable<Employee[]>{
    //const headers = this.buildHeaders()
    return this.http.get<Employee[]>(
      `${this.backendUrl}/employees`
      //{ headers }
    );
   }


  deleteEmployee(id: number): Observable<string> {
    return this.http.delete<string>(`${this.backendUrl}/delete/employee/${id}`);
  }

  updateEmployee(id: number , emp: newEmployeeData): Observable<Employee>{
    const fd = new FormData();
    fd.append('firstName', emp.firstName);
    fd.append('lastName', emp.lastName);
    fd.append('email', emp.email);
    fd.append('room',emp.room)
    fd.append('status',emp.status)
    fd.append('phone',emp.phone)
    if (emp.picture) fd.append('picture', emp.picture);

     return this.http.put<Employee>(`${this.backendUrl}/update/employee/${id}`,fd)
  }

  signing(user: SigningData) {
    return this.http.post(`${this.backendUrl}/auth/signing`, user);
  }

  login(credentials: LoginData): Observable<User> {
     return this.http.post<User>(`${this.backendUrl}/auth/login`, credentials)
  }



}
