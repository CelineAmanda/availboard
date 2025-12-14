import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAvailabilityComponent } from './add.availability.component';

describe('AddAvailabilityComponent', () => {
  let component: AddAvailabilityComponent;
  let fixture: ComponentFixture<AddAvailabilityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAvailabilityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddAvailabilityComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
