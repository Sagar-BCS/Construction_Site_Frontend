import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineryMainComponent } from './machinery-main.component';

describe('MachineryMainComponent', () => {
  let component: MachineryMainComponent;
  let fixture: ComponentFixture<MachineryMainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MachineryMainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MachineryMainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
