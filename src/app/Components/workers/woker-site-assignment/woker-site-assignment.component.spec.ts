import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WokerSiteAssignmentComponent } from './woker-site-assignment.component';

describe('WokerSiteAssignmentComponent', () => {
  let component: WokerSiteAssignmentComponent;
  let fixture: ComponentFixture<WokerSiteAssignmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WokerSiteAssignmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WokerSiteAssignmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
