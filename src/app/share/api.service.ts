import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Availability, Employee, Room} from './model';
import {newRoomData} from '../room.component/room.component';
import {newEmployeeData} from '../employee.component/employee.component';
import {newAvailabilityData} from '../home.component/home.component';

@Injectable({
  providedIn:'root'
})
export class ApiService{
   private backendUrl = 'http://localhost:443/availBoard'

  constructor(private http: HttpClient) {
  }

  getRooms():Observable<Room[]>{
     return this.http.get<Room[]>(`${this.backendUrl}/rooms`)
  }

  createRoom(newRoom: Omit<newRoomData, 'id'>): Observable<Room> {
    return this.http.post<Room>(`${this.backendUrl}/rooms/add`, newRoom);
  }

  createEmployee(emp: newEmployeeData): Observable<Employee> {
    const fd = new FormData();
    fd.append('firstName', emp.firstName);
    fd.append('lastName', emp.lastname);
    fd.append('email', emp.email);
    if (emp.picture) fd.append('picture', emp.picture);

    return this.http.post<Employee>(`${this.backendUrl}/employees/add`, fd);
  }

  getEmployees():Observable<Employee[]>{
     return this.http.get<Employee[]>(`${this.backendUrl}/employees`)
   }

   createAvailability(avail : newAvailabilityData): Observable<Availability>{
     return this.http.post<Availability>(`${this.backendUrl}/availability/add`, {
       employeeId: avail.employeeId,
       roomId: avail.roomId,
       status: avail.status
     })
   }

   getAvailabilities() : Observable<Availability[]>{
     this.http.get<Availability[]>(`${this.backendUrl}/availabilities`).subscribe((resuly)=>{
       console.log(resuly)
     })
     return this.http.get<Availability[]>(`${this.backendUrl}/availabilities`)
   }

}
