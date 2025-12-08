import { Component } from '@angular/core';
import { NgbDateStruct, NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BehaviorSubject, combineLatest, map, Observable, switchMap, tap} from 'rxjs';

import { AddAssignmentModalComponent } from '../add-assignment-modal/add-assignment-modal.component';
import { GroupedWorkAssignment, WorkAssignment } from '../../../Models/workAssignment.models';
import { WorkAssignmentService } from '../../../Services/work-assignment.service';





@Component({
  selector: 'app-daily-work-board',
  standalone: false,
  templateUrl: './daily-work-board.component.html',
  styleUrl: './daily-work-board.component.scss'
})
export class DailyWorkBoardComponent {
  selectedSiteId$ = new BehaviorSubject<number | null>(null);
  selectedDate: NgbDateStruct;
  // dateString$: BehaviorSubject<string>;


  refreshTrigger$ = new BehaviorSubject<void>(undefined);
  groupedAssignments$!: Observable<GroupedWorkAssignment[]>;
  isLoadingAssignments = true;


  constructor(
    private calendar: NgbCalendar,
    private modalService: NgbModal,
    private assignmentService: WorkAssignmentService
  ) {
    this.selectedDate = this.calendar.getToday();
    // this.dateString$ = new BehaviorSubject(this.formatNgbDate(this.selectedDate));
  }

  ngOnInit(): void {
    
    const combinedTriggers$ = combineLatest([
      this.selectedSiteId$,
      this.refreshTrigger$
    ]);

    this.groupedAssignments$ = combinedTriggers$.pipe(
      // tap(([siteId, _]) => console.log(`Triggered fetch for Site ID: ${siteId}, Date: ${this.formatNgbDate(this.selectedDate)}`)),
      switchMap(([siteId, _]) => {
        this.isLoadingAssignments = true;
        if (!siteId) {
          return []; 
        }
        const dateInStr = this.formatNgbDate(this.selectedDate);
        return this.assignmentService.getAssignments(siteId, dateInStr);
      }),
    
      map(assignments => this.groupAssignmentsByTask(assignments)),
      tap(() => this.isLoadingAssignments = false)
    );
  }
  private groupAssignmentsByTask(assignments: WorkAssignment[]): GroupedWorkAssignment[] {
    if (!assignments || assignments.length === 0) return [];
    const groups = new Map<string, WorkAssignment[]>();
    for (const assignment of assignments) {
      if (!groups.has(assignment.taskName)) {
        groups.set(assignment.taskName, []);
      }
      groups.get(assignment.taskName)!.push(assignment);
    }
    return Array.from(groups.entries()).map(([taskName, assignments]) => ({
      taskName,
      assignments
    }));
  }
  onSiteSelected(siteId: number | null): void {
    // debugger
    this.selectedSiteId$.next(siteId);
    // this.refreshTrigger$.next(); 
  }

  onDateChange(): void {
    // debugger
    this.refreshTrigger$.next(); 
  }

  refreshList(): void {
    this.refreshTrigger$.next();
  }

  openAssignmentModal(): void {
    const siteId = this.selectedSiteId$.value;
    if (!siteId) return;

    const modalRef = this.modalService.open(AddAssignmentModalComponent, { size: 'xl', centered: true });
    modalRef.componentInstance.siteId = siteId;
    modalRef.componentInstance.assignedDate = this.formatNgbDate(this.selectedDate);
    modalRef.componentInstance.durationType = 'Daily';
    
    modalRef.componentInstance.assignmentAdded.subscribe(() => {
      this.refreshList();
    });
  }

  private formatNgbDate(date: NgbDateStruct): string {
    var datereturn = `${date.year}-${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`;
    // console.log(datereturn);
    
    return datereturn;
  }
}
