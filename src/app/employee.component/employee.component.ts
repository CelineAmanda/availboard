import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {AddEmployeeComponent} from './add.employee.component/add.employee.component';
import {ApiService} from '../share/api.service';
import {Employee} from '../share/model';
import {MatButton} from '@angular/material/button';
import {DeleteEmployeeComponent} from './delete.employee.component/delete.employee.component';
import {EmployeeCardComponent} from '../employee.card.component/employee.card.component';
export interface newEmployeeData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: string;
  room: string;
  picture: File | null;
}

@Component({
  selector: 'app-employee.component',
  imports: [
    MatButton,
    EmployeeCardComponent,
  ],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css',
})
export class EmployeeComponent implements OnInit {
  employees: Employee[] = [];
  readonly dialog = inject(MatDialog);
  apiUrl: string = 'http://localhost:8080/availBoard';

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  loadData(): void{
    this.apiService.getEmployees().subscribe((result)=>{
      this.employees = result;
      this.cdr.markForCheck();
    })
  }
  ngOnInit(): void {
    this.loadData()
    }

  openCreationForm() {
    const dialogRef = this.dialog.open<AddEmployeeComponent,{emplData: newEmployeeData, isNewEmployee: boolean},Employee>(
      AddEmployeeComponent,
      {
        data: {emplData: {firstName:'',lastName:'',email:'',room:'',status:'',phone:'',picture:null},
          isNewEmployee:true}
      });

      dialogRef.afterClosed().subscribe(result => {
        if(!result) return;
        this.employees = [result, ...this.employees];
        this.cdr.markForCheck();

      });
  }

  deleteEmployee(employeeId : number):void{
    this.apiService.deleteEmployee(employeeId).subscribe(
      {
        next: () =>{
          this.employees = this.employees.filter(e => e.id !== employeeId);
          this.cdr.markForCheck();
        },
        error: (err)=>{
          console.error('Employee deletion failed', err)
        }
      }
    );
  }

  openUpdateForm(empl : Employee) {
    const dialogRef = this.dialog.open<AddEmployeeComponent, {emplData: newEmployeeData, isNewEmployee: boolean, emplId:number },Employee>(
      AddEmployeeComponent,
      {
        data: {
          emplData: {firstName:empl.firstName,lastName:empl.lastName,email:empl.email,room:empl.room,status:empl.status,phone: empl.phone,picture:null},
          isNewEmployee: false,
          emplId: empl.id
        }
      });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.employees = this.employees.map(e => e.id === empl.id ? { ...e, ...result } as any : e);
      this.cdr.markForCheck();
    });
  }

  openDeleteDialog(emp : Employee){
    const dialogRef = this.dialog.open<DeleteEmployeeComponent, {delete:false, employeeName : string },{delete:false, employeeName : string}>(
      DeleteEmployeeComponent,
      {
        data : { delete:false, employeeName : emp.lastName == null ? '': emp.lastName}
      });
      dialogRef.afterClosed().subscribe((result) => {
        if(!result) return ;
        if(result.delete){ this.deleteEmployee(emp.id);}
      })
  }
  onEdit(emp: Employee) {
    this.openUpdateForm(emp);
  }

  onDelete(emp: Employee) {
    this.openDeleteDialog(emp);
  }
}
