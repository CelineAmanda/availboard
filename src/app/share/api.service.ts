import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Employee, EmployeeList, LoginData, SigningData, User} from './model';
import {newEmployeeData} from '../employee.component/employee.component';

@Injectable({
  providedIn:'root'
})
export class ApiService{
   private backendUrl = 'http://localhost:8080/availBoard'

  constructor(private http: HttpClient) {}

  createEmployee(emp: newEmployeeData): Observable<Employee> {
      return this.http.post<Employee>(`${this.backendUrl}/employees`, this.buildFormData(emp));
  }

  getEmployees(pageIndex:number,pageSize: number):Observable<EmployeeList>{
    const params = new HttpParams()
      .set('page', pageIndex)
      .set('size', pageSize);

     return this.http.get<EmployeeList>(`${this.backendUrl}/employees`, {params});
   }

  deleteEmployee(id: number): Observable<string> {
    return this.http.delete<string>(`${this.backendUrl}/employees/${id}`);
  }

  updateEmployee(id: number , emp: newEmployeeData): Observable<Employee>{
     return this.http.put<Employee>(`${this.backendUrl}/employees/${id}`,this.buildFormData(emp))
  }

  signing(user: SigningData) {
    return this.http.post(`${this.backendUrl}/auth/signing`, user);
  }

  login(credentials: LoginData): Observable<User> {
     return this.http.post<User>(`${this.backendUrl}/auth/login`, credentials)
  }

  buildFormData(emp: newEmployeeData) : FormData{
     const fd = new FormData();
     fd.append('firstName', emp.firstName);
     fd.append('lastName', emp.lastName);
     fd.append('email', emp.email);
     fd.append('room',emp.room);
     fd.append('status',emp.status);
     fd.append('phone',emp.phone);
     fd.append('jobPosition',emp.jobPosition)
     if (emp.picture) fd.append('picture', emp.picture);
     return fd;
   }
}
