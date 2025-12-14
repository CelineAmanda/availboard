import {Component, inject, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {Room} from '../share/model';
import {ApiService} from '../share/api.service';
import {MatTableModule} from '@angular/material/table';
import {MatDialog} from '@angular/material/dialog';
import {AddRoomComponent} from './add.room.component/add.room.component';

export interface newRoomData{
  capacity :number,
  name: string
}
@Component({
  selector: 'app-room.component',
  imports: [
    FormsModule,
    MatTableModule,
  ],
  templateUrl: './room.component.html',
  styleUrl: './room.component.css',
})
export class RoomComponent implements OnInit{
  readonly dialog = inject(MatDialog);
  rooms: Room[] = [];
  displayedColumns: string[] = ['name', 'capacity', 'leftPlaces', 'actions'];


  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadData()
  }

  loadData(): void {
    this.api.getRooms().subscribe( result => {
        this.rooms = result;
        console.log('room list')
        console.log(this.rooms)
      }
    )
  }


  openModal(): void {
    const dialogRef = this.dialog.open<AddRoomComponent, newRoomData, newRoomData>(
      AddRoomComponent,
      {
        width: '400px',
        data: { name: '', capacity: null as any },
      }
    );

    dialogRef.afterClosed().subscribe(result => {
      if(!result) return;

      this.api.createRoom(result).subscribe({
        next: (createdRoom) => {
          this.rooms = [...this.rooms, createdRoom];
        },
        error:(err) => {
          console.error('Room creation failed', err);
        }
      })
    })
  }
}


