import { TestBed } from '@angular/core/testing';

import { WorkAssignmentService } from './work-assignment.service';

describe('WorkAssignmentService', () => {
  let service: WorkAssignmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WorkAssignmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
