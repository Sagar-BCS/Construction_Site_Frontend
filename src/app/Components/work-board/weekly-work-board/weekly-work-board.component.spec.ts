import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeeklyWorkBoardComponent } from './weekly-work-board.component';

describe('WeeklyWorkBoardComponent', () => {
  let component: WeeklyWorkBoardComponent;
  let fixture: ComponentFixture<WeeklyWorkBoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WeeklyWorkBoardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeeklyWorkBoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
