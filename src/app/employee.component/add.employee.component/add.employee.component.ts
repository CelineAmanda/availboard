import {Component, inject} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatButton, MatIconButton} from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {newEmployeeData} from '../employee.component';
import {MatIcon} from '@angular/material/icon';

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
    MatIconButton
  ],
  templateUrl: './add.employee.component.html',
  styleUrl: './add.employee.component.css',
})
export class AddEmployeeComponent {

  readonly dialogRef = inject(MatDialogRef<AddEmployeeComponent>);
  readonly data = inject<newEmployeeData>(MAT_DIALOG_DATA);

  selectedFileName = '';

  cancel() {
    this.dialogRef.close();
  }

  save() {
    this.dialogRef.close({
      email: this.data.email,
      firstName: this.data.firstName,
      lastName: this.data.lastName,
      picture: this.data.picture,
      room: this.data.room,
      phone: this.data.phone,
      status: this.data.status,
    })
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    this.data.picture = file;
    this.selectedFileName = file ? file.name : '';
  }

  clearSelectedFile(): void {
    this.selectedFileName = '';
  }


}
