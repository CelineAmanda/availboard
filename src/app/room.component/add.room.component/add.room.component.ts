import {Component, Inject} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {FormsModule} from '@angular/forms';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {Room} from '../../share/model';
import {ApiService} from '../../share/api.service';
import {newRoomData} from '../room.component';

@Component({
  selector: 'app-add.room.component',
  imports: [
    MatDialogTitle,
    FormsModule,
    MatDialogContent,
    MatFormField,
    MatLabel,
    MatInput,
    MatDialogActions,
    MatButton
  ],
  templateUrl: './add.room.component.html',
  styleUrl: './add.room.component.css',
})
export class AddRoomComponent {
  constructor(
    private api: ApiService,
    public dialogRef: MatDialogRef<AddRoomComponent, newRoomData>,
    @Inject(MAT_DIALOG_DATA) public data: Room
  ) {}

  cancel(): void {
    this.dialogRef.close();
  }

  save(): void {
    this.dialogRef.close({
      name:this.data.name,
      capacity:this.data.capacity,
    });
  }
}

