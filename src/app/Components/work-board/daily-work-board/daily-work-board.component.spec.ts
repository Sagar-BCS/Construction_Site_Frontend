import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyWorkBoardComponent } from './daily-work-board.component';

describe('DailyWorkBoardComponent', () => {
  let component: DailyWorkBoardComponent;
  let fixture: ComponentFixture<DailyWorkBoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DailyWorkBoardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyWorkBoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
