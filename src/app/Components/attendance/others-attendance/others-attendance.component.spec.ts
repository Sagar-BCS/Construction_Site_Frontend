import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OthersAttendanceComponent } from './others-attendance.component';

describe('OthersAttendanceComponent', () => {
  let component: OthersAttendanceComponent;
  let fixture: ComponentFixture<OthersAttendanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OthersAttendanceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OthersAttendanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
