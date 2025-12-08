import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StartLogModalComponent } from './start-log-modal.component';

describe('StartLogModalComponent', () => {
  let component: StartLogModalComponent;
  let fixture: ComponentFixture<StartLogModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StartLogModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StartLogModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
