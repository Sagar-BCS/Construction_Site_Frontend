import { Component, EventEmitter, Output, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { AttendanceService } from '../../../Services/attendance.service';
import { SnackBarService } from '../../../Services/snack-bar.service';

@Component({
  selector: 'app-attendance-actions',
  standalone: false,
  templateUrl: './attendance-actions.component.html',
  styleUrl: './attendance-actions.component.scss'
})
export class AttendanceActionsComponent {
  @Output() onActionSuccess = new EventEmitter<void>();

  isActionInProgress = false;

  constructor(
    private attendanceService: AttendanceService,
    private snackBarService: SnackBarService
  ) { }

  checkIn(): void {
    this.handleAttendanceAction('entry');
  }

  checkOut(): void {
    this.handleAttendanceAction('exit');
  }

  private handleAttendanceAction(type: 'entry' | 'exit'): void {
    this.isActionInProgress = true;
    this.attendanceService.recordAttendance(type)
      .pipe(finalize(() => this.isActionInProgress = false))
      .subscribe({
        next: (response) => {
          this.snackBarService.showSuccess(response.message);
          this.onActionSuccess.emit();
        },
        error: () => {
        }
      });
  }
}
