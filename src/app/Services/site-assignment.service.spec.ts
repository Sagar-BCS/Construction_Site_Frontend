import { TestBed } from '@angular/core/testing';

import { SiteAssignmentService } from './site-assignment.service';

describe('SiteAssignmentService', () => {
  let service: SiteAssignmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SiteAssignmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
