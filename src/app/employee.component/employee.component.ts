import {Component, inject, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {AddEmployeeComponent} from './add.employee.component/add.employee.component';
import {ApiService} from '../share/api.service';
import {Employee} from '../share/model';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow, MatRowDef, MatTable
} from '@angular/material/table';

export interface newEmployeeData{
  firstName: string;
  lastname: string;
  email: string;
  picture: File | null;
}

@Component({
  selector: 'app-employee.component',
  imports: [
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatTable,
    MatHeaderCellDef
  ],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css',
})
export class EmployeeComponent implements OnInit{
  employees : Employee[] =[];
  readonly dialog = inject(MatDialog);
  displayedColumns: string[] = ['number', 'firstname', 'lastname', 'email'];

  constructor(private apiService: ApiService) {
  }

  ngOnInit(): void {
        this.apiService.getEmployees().subscribe((result)=>{
          result.forEach(
            (emp) => console.log(emp.lastName)
          )
          this.employees = result;
        })
    }
  openForm() {
    const dialogRef = this.dialog.open<AddEmployeeComponent,newEmployeeData,newEmployeeData>(
      AddEmployeeComponent,
      {
        data: {firstName:'',lastname:'',email:'',picture:null},
      });

      dialogRef.afterClosed().subscribe(result => {
        if(!result) return;

        this.apiService.createEmployee(result).subscribe(
          {
            next :(createdEmployee) => {
              this.employees = [...this.employees, createdEmployee];
            },
            error: (err) => {
              console.error('Employee creation failed',err);
            }
          })
      });
  }
}
