import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddWorkScheduleComponent } from './add-work-schedule.component';

describe('AddWorkScheduleComponent', () => {
  let component: AddWorkScheduleComponent;
  let fixture: ComponentFixture<AddWorkScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddWorkScheduleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddWorkScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
