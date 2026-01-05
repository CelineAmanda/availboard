import {ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {interval, Subject, takeUntil, timer} from 'rxjs';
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
export class EmployeeTvBoard implements OnInit, OnDestroy {
  employees: Employee[] = [];
  totalElements = 0;
  pageIndex = 0;
  pageSize = 5;

  now = new Date();
  apiUrl: string = 'http://localhost:8080/availBoard';
  private destroy$ = new Subject<void>();

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    timer(0, 1000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => (this.now = new Date()));

    this.loadData();
    interval(1800000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.nextPage());
  }

  loadData(): void {
    this.apiService.getEmployees(this.pageIndex, this.pageSize)
      .pipe(takeUntil(this.destroy$))
      .subscribe(result => {
        this.employees = result.content;
        this.totalElements = result.page.totalElements;
        this.cdr.markForCheck();
      });
  }

  nextPage(): void {
    const totalPages = Math.ceil(this.totalElements / this.pageSize);

    this.pageIndex = (this.pageIndex + 1) % totalPages;
    this.loadData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

