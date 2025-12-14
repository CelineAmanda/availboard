import {Component, inject, OnInit} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatButton} from "@angular/material/button";
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {MatFormField, MatLabel} from "@angular/material/input";
import {ApiService} from '../../share/api.service';
import {Employee, Room} from '../../share/model';
import {MatOption, MatSelect} from '@angular/material/select';
import {newAvailabilityData} from '../home.component';


@Component({
  selector: 'app-add.availability.component',
  imports: [
    FormsModule,
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
    MatFormField,
    MatLabel,
    ReactiveFormsModule,
    MatSelect,
    MatOption,
  ],
  templateUrl: './add.availability.component.html',
  styleUrl: './add.availability.component.css',
})
export class AddAvailabilityComponent implements OnInit{
  employees : Employee[] = [];
  rooms : Room[] = [];

  readonly dialogRef = inject(MatDialogRef<AddAvailabilityComponent>);
  readonly data = inject<newAvailabilityData>(MAT_DIALOG_DATA);

  constructor(private api : ApiService) {
  }
    ngOnInit(): void {
        this.api.getRooms().subscribe((result)=>{
          this.rooms = result;
        });
      this.api.getEmployees().subscribe((result)=>{
        this.employees = result;
      });
    }

  cancel() {
    this.dialogRef.close();
  }

  save() {

    console.log(this.data.employeeId);
    console.log(this.data.roomId)
    this.dialogRef.close(
      {
        employeeId : this.data.employeeId,
        roomId : this.data.roomId,
        status : this.data.status
      }
    )
  }
}
