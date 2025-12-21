import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {AddEmployeeComponent} from './add.employee.component/add.employee.component';
import {ApiService} from '../share/api.service';
import {Employee} from '../share/model';
import {
  MatCard,
  MatCardActions,
  MatCardContent, MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {DeleteEmployeeComponent} from './delete.employee.component/delete.employee.component';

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
    MatCard,
    MatCardTitle,
    MatCardSubtitle,
    MatCardImage,
    MatCardContent,
    MatCardActions,
    MatButton,
    MatCardHeader
  ],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css',
})
export class EmployeeComponent implements OnInit {
  employees: Employee[] = [];
  readonly dialog = inject(MatDialog);
  apiUrl: string = 'http://localhost:443/availBoard';

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {
  }


  loadData(): void{
    this.apiService.getEmployees().subscribe((result)=>{
      this.employees = result;
    })
  }
  ngOnInit(): void {
        this.loadData()
    }

  openCreationForm() {
    const dialogRef = this.dialog.open<AddEmployeeComponent,newEmployeeData,newEmployeeData>(
      AddEmployeeComponent,
      {
        data: {firstName:'',lastName:'',email:'',room:'',status:'',phone:'',picture:null},
      });

      dialogRef.afterClosed().subscribe(result => {
        if(!result) return;

        this.apiService.createEmployee(result).subscribe(
          {
            next :(created) => {
              this.employees = [created, ...this.employees];
              this.cdr.markForCheck();
            },
            error: (err) => {
              console.error('Employee creation failed',err);
            }
          })
      }
      );

  }


  getEmployeeImageUrl(emp: Employee): string {
    return `${this.apiUrl}/${emp.id}/picture` ;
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
    const dialogRef = this.dialog.open<AddEmployeeComponent,newEmployeeData,newEmployeeData>(
      AddEmployeeComponent,
      {
        data: {firstName:empl.firstName,lastName:empl.lastName,email:empl.email,room:empl.room,status:empl.status,phone: empl.phone,picture:null},
      });

    dialogRef.afterClosed().subscribe(result => {
      if(!result) return;

      this.apiService.updateEmployee( empl.id, result).subscribe(
        {
          next: (updated) => {
            this.employees = this.employees.map(e => e.id === updated.id ? updated : e);
            this.cdr.markForCheck();
          },
          error: (err) => {
            console.error('Employee creation failed',err);
          }
        })
    });

  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = '/avatar.jpg';
  }

  openDeleteDialog(emp : Employee){
    const dialogRef = this.dialog.open<DeleteEmployeeComponent, {delete:false, employeeName : string },{delete:false, employeeName : string}>(
      DeleteEmployeeComponent,
      {
        width: '250px',
        data : { delete:false, employeeName : emp.lastName == null ? '': emp.lastName}
      });

      dialogRef.afterClosed().subscribe((result) => {
        if(!result) return ;
        if(result.delete){ this.deleteEmployee(emp.id);}

      })

  }

  getFirstLetter(name: string | null | undefined): string {
     return name?.trim()?.[0] ?? '';
  }


}
