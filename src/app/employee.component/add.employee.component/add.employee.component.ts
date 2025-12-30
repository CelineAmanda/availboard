import {Component, inject, ViewChild} from '@angular/core';
import {FormsModule, NgModel, ReactiveFormsModule} from '@angular/forms';
import {MatButton, MatIconButton} from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatError, MatFormField, MatInput, MatLabel} from '@angular/material/input';

import {MatIcon} from '@angular/material/icon';
import {ApiService} from '../../share/api.service';
import {HttpErrorResponse} from '@angular/common/http';
import {newEmployeeData} from '../employee.component';

@Component({
  selector: 'app-add.employee.component',
  imports: [
    FormsModule,
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule,
    MatIcon,
    MatIconButton,
    MatError
  ],
  templateUrl: './add.employee.component.html',
  styleUrl: './add.employee.component.css',
})
export class AddEmployeeComponent {

  readonly dialogRef = inject(MatDialogRef<AddEmployeeComponent>);
  readonly data = inject<{emplData: newEmployeeData, isNewEmployee: boolean }>(MAT_DIALOG_DATA);
  readonly updatedData = inject<{emplData: newEmployeeData, isNewEmployee: boolean, emplId:number }>(MAT_DIALOG_DATA);
  selectedFileName = '';
  emailAlreadyUsed:boolean = false;
  @ViewChild('emailModel') emailModel!: NgModel;



  constructor(private apiService : ApiService) {
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    if(this.data.isNewEmployee){
      const createdEmployee = this.buildData(this.data.emplData)
      this.apiService.createEmployee(createdEmployee).subscribe(
        {
          next :(created) => {
            this.dialogRef.close(created)
          },
          error: (err: HttpErrorResponse) => {
            if (err.status === 409) {
              this.emailAlreadyUsed = true;
              this.emailModel.control.setErrors({ emailTaken: true });
            }
          }
        })
    }

    const updatedEmployee = this.buildData(this.updatedData.emplData)
    this.apiService.updateEmployee( this.updatedData.emplId, updatedEmployee).subscribe(
      {
        next: (updated) => {
         this.dialogRef.close(updated)
        },
        error: (err: HttpErrorResponse) => {
          if (err.status === 409) {
            this.emailAlreadyUsed = true;
            this.emailModel.control.setErrors({ emailTaken: true });
          }
        }
      })
  }

  buildData(empl: newEmployeeData) : newEmployeeData{
    return {
      email: empl.email,
      firstName: empl.firstName,
      lastName: empl.lastName,
      picture:empl.picture,
      room: empl.room,
      phone: empl.phone,
      status: empl.status,
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    this.data.emplData.picture = file;
    this.selectedFileName = file ? file.name : '';
  }

  clearSelectedFile(): void {
    this.selectedFileName = '';
  }


}
