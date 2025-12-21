import {Component, inject} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-delete.employee.component',
  imports: [
    MatDialogContent,
    MatDialogActions,
    MatButton,
    MatDialogClose,
    MatDialogTitle
  ],
  templateUrl: './delete.employee.component.html',
  styleUrl: './delete.employee.component.css',
})
export class DeleteEmployeeComponent {

  readonly dialogRef = inject(MatDialogRef<DeleteEmployeeComponent>);
  readonly data = inject<{ delete : boolean , employeeName: string }>(MAT_DIALOG_DATA);


  cancel(){
    this.dialogRef.close()
  }

  delete(){
      this.dialogRef.close({
       delete: true
    })
  }

}
