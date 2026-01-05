import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Subject, takeUntil, timer} from 'rxjs';
import {Employee} from '../share/model';
import {ApiService} from '../share/api.service';

import {EmployeeCardComponent} from '../employee.card.component/employee.card.component';

@Component({
  selector: 'app-employee.tv-board',
  imports: [
    EmployeeCardComponent
  ],
  templateUrl: './employee.tv-board.html',
  styleUrl: './employee.tv-board.css',
})
export class EmployeeTvBoard implements OnInit {
  employees: Employee[] = [];
  apiUrl: string = 'http://localhost:8080/availBoard';
  now = new Date();
  private destroy$ = new Subject<void>();

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    timer(0, 1000).pipe(takeUntil(this.destroy$)).subscribe(() => this.now = new Date());
    this.loadData()
  }

  loadData(): void{
    this.apiService.getEmployees().subscribe((result)=>{
      this.employees = result;
      this.cdr.markForCheck();
    })
  }

}
