import { Component, EventEmitter, Input, Output, SimpleChanges, TemplateRef, ViewChild } from '@angular/core';
import { Observable, BehaviorSubject, switchMap, finalize, map } from 'rxjs';
import {  WorkAssignmentService } from '../../../Services/work-assignment.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { GroupedWorkAssignment, WorkAssignment } from '../../../Models/workAssignment.models';



@Component({
  selector: 'app-assignment-list',
  standalone: false,
  templateUrl: './assignment-list.component.html',
  styleUrl: './assignment-list.component.scss'
})
export class AssignmentListComponent {
  

  @Input() groupedAssignments: GroupedWorkAssignment[] | null = null;
  @Input() isLoading = false;
  @Output() refreshRequested = new EventEmitter<void>();

  activeTab: 'InProgress' | 'NotStarted' | 'Completed' = 'InProgress';

  
  @ViewChild('progressModalContent') private modalContent!: TemplateRef<any>;
  progressForm: FormGroup;
  currentAssignment: WorkAssignment | null = null;
  isLoggingProgress = false;

  constructor(
    private assignmentService: WorkAssignmentService,
    private snackBar: SnackBarService,
    private modalService: NgbModal,
    private fb: FormBuilder

  ) {
    this.progressForm = this.fb.group({
      hoursWorked: [null, [Validators.required, Validators.min(0.1), Validators.max(24)]],
      notes: ['']
    });
  }

  

  
  updateStatus(assignmentId: number, status: 'NotStarted' | 'InProgress' | 'Completed'): void {
    this.assignmentService.updateStatus(assignmentId, status).subscribe(() => {
      this.snackBar.showSuccess('Status updated successfully!');
      this.refreshRequested.emit(); 
    });
  }

  openProgressModal(assignment: WorkAssignment): void {
    this.currentAssignment = assignment;
    this.progressForm.reset();
    this.modalService.open(this.modalContent, { centered: true });
  }

  logProgress(): void {
    if (this.progressForm.invalid || !this.currentAssignment) return;

    this.isLoggingProgress = true;
    this.assignmentService.addProgressLog(this.currentAssignment.assignmentId, this.progressForm.value)
      .pipe(finalize(() => this.isLoggingProgress = false))
      .subscribe(() => {
        this.snackBar.showSuccess('Progress logged successfully!');
        this.modalService.dismissAll();
        this.refreshRequested.emit(); 
      });
  }
}
