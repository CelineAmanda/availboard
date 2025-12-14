import {Component, inject} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatButton} from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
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
    ReactiveFormsModule
  ],
  templateUrl: './add.employee.component.html',
  styleUrl: './add.employee.component.css',
})
export class AddEmployeeComponent {

  readonly dialogRef = inject(MatDialogRef<AddEmployeeComponent>);
  readonly data = inject<newEmployeeData>(MAT_DIALOG_DATA);
  selectedFile: File | null = null;

  cancel() {
    this.dialogRef.close();
  }

  save() {
    this.dialogRef.close({
      email: this.data.email,
      firstName: this.data.firstName,
      lastname: this.data.lastname,
      picture: this.selectedFile,
    })
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] ?? null;
  }

}
