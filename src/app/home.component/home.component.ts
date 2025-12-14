import {Component, inject, OnInit} from '@angular/core';
import {RouterModule} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow, MatRowDef, MatTable
} from "@angular/material/table";

import {MatDialog} from '@angular/material/dialog';
import {AddAvailabilityComponent} from './add.availability.component/add.availability.component';
import {Availability} from '../share/model';
import {ApiService} from '../share/api.service';


export interface newAvailabilityData{
  employeeId : number;
  roomId: number;
  status: boolean
}
@Component({
  selector: 'app-home.component',
  imports: [RouterModule, FormsModule, MatCell, MatCellDef, MatColumnDef, MatHeaderCell, MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatTable, MatHeaderCellDef],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit{

  readonly dialog = inject(MatDialog);
  availabilities : Availability[] = [];
  displayedColumns: string[] = ['employee', 'room', 'status', 'actions'];

  constructor(private api : ApiService) {
  }

  ngOnInit(): void {
       this.api.getAvailabilities().subscribe((result)=>{

         console.log('availabilities from API:', result);
         this.availabilities = result;
       })
    }
  openModal() {
    const dialogRef = this.dialog.open<AddAvailabilityComponent,newAvailabilityData,newAvailabilityData>(
      AddAvailabilityComponent,
      {
        data : {employeeId: 0 , roomId: 0, status: false}
      }
    );
    dialogRef.afterClosed().subscribe((result) =>{
      if(!result) return;
      this.api.createAvailability(result).subscribe({
        next:(newAvail)=> {
          this.availabilities = [...this.availabilities, newAvail];
        },

        }
      )
    });
  }
}
