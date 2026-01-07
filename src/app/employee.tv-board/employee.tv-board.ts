import {ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {interval, Subject, takeUntil, timer} from 'rxjs';
import {Employee} from '../share/model';
import {ApiService} from '../share/api.service';

import {EmployeeCardComponent} from '../employee.card.component/employee.card.component';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-employee.tv-board',
  imports: [
    EmployeeCardComponent,
    DatePipe
  ],
  templateUrl: './employee.tv-board.html',
  styleUrl: './employee.tv-board.css',
})
export class EmployeeTvBoard implements OnInit, OnDestroy {
  employees: Employee[] = [];
  totalElements = 0;
  pageIndex = 0;
  pageSize = 2;

  now = new Date();
  private timer?: number;
  apiUrl: string = 'http://localhost:8080/availBoard';
  private destroy$ = new Subject<void>();

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    timer(0, 1000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => (this.now = new Date()));

    this.loadData();
    interval(10000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.nextPage();
        this.now = new Date()
      });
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
    if (this.timer) window.clearInterval(this.timer);
  }
}

