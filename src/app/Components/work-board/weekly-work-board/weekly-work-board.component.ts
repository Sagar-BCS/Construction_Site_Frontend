import { Component } from '@angular/core';
import {AsyncPipe} from '@angular/common';
import { GroupedWorkAssignment, WorkAssignment } from '../../../Models/workAssignment.models';
import { NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BehaviorSubject, Observable, combineLatest, tap, switchMap, of, map, finalize, startWith } from 'rxjs';
import { WorkAssignmentService } from '../../../Services/work-assignment.service';
import { AddAssignmentModalComponent } from '../add-assignment-modal/add-assignment-modal.component';

interface DayColumn {
  date: Date;
  assignments: WorkAssignment[];
}

@Component({
  selector: 'app-weekly-work-board',
  standalone: false,
  templateUrl: './weekly-work-board.component.html',
  styleUrl: './weekly-work-board.component.scss'
})



export class WeeklyWorkBoardComponent {
  selectedSiteId$ = new BehaviorSubject<number | null>(null);
  
  
  weekStartDate$ = new BehaviorSubject<Date>(this.getStartOfWeek(new Date()));
  
  weeklyData$!: Observable<{ isLoading: boolean; columns: DayColumn[] }>;
  weeklyColumns$!: Observable<DayColumn[]>;
  isLoading = true;

  constructor(
    private assignmentService: WorkAssignmentService,
    private calendar: NgbCalendar,
    private modalService: NgbModal

  ) {}
  ngOnInit(): void {
    // 1. Combine all user inputs into a single source stream
    const source$ = combineLatest([
      this.selectedSiteId$,
      this.weekStartDate$
    ]);

    // 2. Build the main data stream off this single source
    this.weeklyData$ = source$.pipe(
      switchMap(([siteId, startDate]) => {
        // If there's no site selected, return a non-loading, empty state immediately
        if (!siteId) {
          return of({ isLoading: false, columns: [] });
        }
        
        // If there is a site, calculate the date range and fetch data
        const endDate = new Date(startDate);
        endDate.setDate(startDate.getDate() + 6);

        return this.assignmentService.getAssignmentsByRange(
          siteId,
          this.formatDate(startDate),
          this.formatDate(endDate)
        ).pipe(
          // Transform the flat API response into the daily columns we need
          map(allAssignments => {
            return {
              isLoading: false,
              columns: this.createDailyColumns(startDate, allAssignments)
            };
          }),
          // IMPORTANT: Before the API call starts, emit a loading state
          startWith({ isLoading: true, columns: [] })
        );
      })
    );
  }

  // ngOnInit(): void {
  //   const combinedTriggers$ = combineLatest([
  //     this.selectedSiteId$,
  //     this.weekStartDate$
  //   ]);

  //   // this.weeklyColumns$ = combinedTriggers$.pipe(
  //   //   tap(() => this.isLoading = true),
  //   //   switchMap(([siteId, startDate]) => {
  //   //     if (!siteId) {
  //   //       return of([]); 
  //   //     }
  //   //     const endDate = new Date(startDate);
  //   //     endDate.setDate(startDate.getDate() + 6); 
  //   //     return this.assignmentService.getAssignmentsByRange(siteId, this.formatDate(startDate), this.formatDate(endDate));
  //   //   }),
      
  //   //   map(allAssignments => this.createDailyColumns(this.weekStartDate$.value, allAssignments)),
  //   //   tap(() => this.isLoading = false)
  //   // );
  //    this.weeklyColumns$ = combinedTriggers$.pipe(
  //     // The core of the fix is in this switchMap
  //     switchMap(([siteId, startDate]) => {
  //       // 1. If no site is selected, immediately return an empty array and stop loading.
  //       if (!siteId) {
  //         this.isLoading = false;
  //         return of([]); // 'of([])' creates an observable that emits an empty array and completes.
  //       }

  //       // 2. If a site IS selected, set loading to true and make the API call.
  //       this.isLoading = true;
  //       const endDate = new Date(startDate);
  //       endDate.setDate(startDate.getDate() + 6);
        
  //       return this.assignmentService.getAssignmentsByRange(
  //         siteId, 
  //         this.formatDate(startDate), 
  //         this.formatDate(endDate)
  //       ).pipe(
  //           // 3. The finalize operator GUARANTEES this code will run,
  //           // whether the API call succeeds or fails.
  //           finalize(() => this.isLoading = false)
  //       );
  //     }),
  //     // This map operator now only runs when we have actual data from the API
  //     map(allAssignments => this.createDailyColumns(this.weekStartDate$.value, allAssignments))
  //   );
  // }

  
  goToPreviousWeek(): void {
    const newDate = new Date(this.weekStartDate$.value);
    newDate.setDate(newDate.getDate() - 7);
    this.weekStartDate$.next(newDate);
  }

  goToNextWeek(): void {
    const newDate = new Date(this.weekStartDate$.value);
    newDate.setDate(newDate.getDate() + 7);
    this.weekStartDate$.next(newDate);
  }

  goToToday(): void {
    this.weekStartDate$.next(this.getStartOfWeek(new Date()));
  }

  
  onSiteSelected(siteId: number | null): void {
    this.selectedSiteId$.next(siteId);
  }

  
  openAssignmentModal(forDate: Date): void {
    const siteId = this.selectedSiteId$.value;
    if (!siteId) return;
    const modalRef = this.modalService.open(AddAssignmentModalComponent, { size: 'xl', centered: true });
    modalRef.componentInstance.siteId = siteId;
    modalRef.componentInstance.assignedDate = this.formatDate(forDate);
    // modalRef.componentInstance.assignmentAdded.subscribe(() => this.refreshWeek());
    modalRef.componentInstance.durationType = 'Daily';
     modalRef.componentInstance.assignmentAdded.subscribe(() => {
      this.weekStartDate$.next(this.weekStartDate$.value);
    });
    
  }
  
  refreshWeek(): void {
   
    this.weekStartDate$.next(this.weekStartDate$.value);
  }

  
  // private createDailyColumns(startDate: Date, allAssignments: WorkAssignment[]): DayColumn[] {
  //   const columns: DayColumn[] = [];
  //   for (let i = 0; i < 7; i++) {
  //     const currentDate = new Date(startDate);
  //     currentDate.setDate(startDate.getDate() + i);
  //     const currentDateString = this.formatDate(currentDate);

  //     columns.push({
  //       date: currentDate,
  //       assignments: allAssignments.filter(a => this.formatDate(new Date(a.assignedDate)) === currentDateString)
  //     });
  //   }
  //   return columns;
  // }
  private createDailyColumns(startDate: Date, allAssignments: WorkAssignment[]): DayColumn[] {
  const columns: DayColumn[] = [];
  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    const currentDateString = this.formatDate(currentDate);

    columns.push({
      date: currentDate,
      assignments: allAssignments.filter(a => 
        a.assignedDate && this.formatDate(new Date(a.assignedDate)) === currentDateString
      )
    });
  }
  return columns;
}

  private getStartOfWeek(date: Date): Date {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); 
    return new Date(d.setDate(diff));
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  public groupAssignmentsByTask(assignments: WorkAssignment[]): GroupedWorkAssignment[] {
    if (!assignments || assignments.length === 0) {
      return [];
    }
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
}
