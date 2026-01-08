import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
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
import {ApiService} from '../share/api.service';
import {HttpErrorResponse} from '@angular/common/http';
import {newEmployeeData} from '../employee.component/employee.component';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add.employee.component.html',
  styleUrl: './add.employee.component.css',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatFormField,
    MatInput,
    MatLabel,
    MatIcon,
    MatIconButton,
    MatError
  ]
})
export class AddEmployeeComponent implements OnInit {
  readonly dialogRef = inject(MatDialogRef<AddEmployeeComponent>);
  readonly data = inject<{emplData: newEmployeeData, isNewEmployee: boolean, emplId: number}>(MAT_DIALOG_DATA);

  employeeForm!: FormGroup;
  selectedFileName = '';
  emailAlreadyUsed = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    this.employeeForm = this.fb.group({
      firstName: [this.data.emplData.firstName || ''],
      lastName: [this.data.emplData.lastName || '', Validators.required],
      email: [this.data.emplData.email || '', [Validators.required, Validators.email]],
      phone: [this.data.emplData.phone || ''],
      status: [this.data.emplData.status || ''],
      room: [this.data.emplData.room || ''],
      jobPosition: [this.data.emplData.jobPosition || ''],
      picture: [null]
    });

    if (!this.data.isNewEmployee && this.data.emplData.picture) {
      this.selectedFileName = 'Existing picture';
    }
  }

  cancel() {
    this.dialogRef.close();
  }

  save() {
    if (this.employeeForm.invalid) return;

    const dataToSend = this.data.isNewEmployee
      ? this.employeeForm.value
      : this.getChangedValues();

    console.log(dataToSend)
    const apiCall = this.data.isNewEmployee
      ? this.apiService.createEmployee(dataToSend)
      : this.apiService.updateEmployee(this.data.emplId, dataToSend);

    apiCall.subscribe({
      next: (result) => {
        this.dialogRef.close(result);
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 409) {
          this.emailAlreadyUsed = true;
          this.employeeForm.get('email')?.setErrors({ emailTaken: true });
        }
      }
    });
  }

  getChangedValues(): newEmployeeData{
    const changes: newEmployeeData = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      status: '',
      room: '',
      jobPosition:'',
      picture: null,
    };
    (Object.keys(this.employeeForm.controls) as Array<keyof newEmployeeData>)
      .forEach(key => {
        const control = this.employeeForm.get(key);

        if (key === 'picture') {
          if (this.selectedFileName && this.selectedFileName !== 'Existing picture') {
            changes.picture = control?.value;
          }
          return;
        }

        if (
          control?.dirty &&
          control.value !== this.data.emplData[key]
        ) {
          changes[key] = control.value;
        }
      });

    return changes;
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    this.employeeForm.patchValue({ picture: file });
    this.employeeForm.get('picture')?.markAsDirty();
    this.selectedFileName = file ? file.name : '';
  }

  clearSelectedFile() {
    this.selectedFileName = '';
    this.employeeForm.patchValue({ picture: null });
    this.employeeForm.get('picture')?.markAsPristine();
  }
}
