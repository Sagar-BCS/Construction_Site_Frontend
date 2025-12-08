import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignSitesComponent } from './assign-sites.component';

describe('AssignSitesComponent', () => {
  let component: AssignSitesComponent;
  let fixture: ComponentFixture<AssignSitesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssignSitesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignSitesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
