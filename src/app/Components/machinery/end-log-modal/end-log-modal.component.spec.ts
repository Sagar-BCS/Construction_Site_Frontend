import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndLogModalComponent } from './end-log-modal.component';

describe('EndLogModalComponent', () => {
  let component: EndLogModalComponent;
  let fixture: ComponentFixture<EndLogModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EndLogModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EndLogModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
