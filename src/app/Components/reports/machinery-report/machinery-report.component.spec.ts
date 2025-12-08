import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineryReportComponent } from './machinery-report.component';

describe('MachineryReportComponent', () => {
  let component: MachineryReportComponent;
  let fixture: ComponentFixture<MachineryReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MachineryReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MachineryReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
