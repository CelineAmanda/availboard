import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeTvBoard } from './employee.tv-board';

describe('EmployeeTvBoard', () => {
  let component: EmployeeTvBoard;
  let fixture: ComponentFixture<EmployeeTvBoard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeTvBoard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeTvBoard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
