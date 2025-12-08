import { Component, EventEmitter, inject, Output } from '@angular/core';
import { NgbCalendar, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { finalize } from 'rxjs';

import { HomeContentService } from '../../../Services/home-content.service';
import { SnackBarService } from '../../../Services/snack-bar.service';




@Component({
  selector: 'app-add-work-schedule',
  standalone: false,
  templateUrl: './add-work-schedule.component.html',
  styleUrl: './add-work-schedule.component.scss'
})
export class AddWorkScheduleComponent {
  @Output() onScheduleAdded = new EventEmitter<void>();

  private homeService = inject(HomeContentService);
  private snackBarService = inject(SnackBarService);
  private calendar = inject(NgbCalendar);

  scheduleDate: NgbDateStruct = this.calendar.getToday();
  startTime: string = '08:00';
  endTime: string = '17:00';

  isSubmitting = false;
  

  saveSchedule(form: { valid: any; }): void {
    if (!form.valid) {
      this.snackBarService.showError('Please fill out all fields.');
      return;
    }

    this.isSubmitting = true;
    
    const date = this.scheduleDate;
    const scheduleDateString = `${date.year}-${String(date.month).padStart(2, '0')}-${String(date.day).padStart(2, '0')}`;

    const payload = {
      scheduleDate: scheduleDateString,
      startTime: this.startTime,
      endTime: this.endTime
    };
    console.log(payload);
    
    this.homeService.addWorkSchedule(payload)
      .pipe(finalize(() => this.isSubmitting = false))
      .subscribe({
        next: (response) => {
          this.snackBarService.showSuccess(response.message);
          this.onScheduleAdded.emit(); 
          this.resetForm();
        },
        error: () => {
        }
      });
  }

  resetForm(): void {
    this.scheduleDate = this.calendar.getToday();
    this.startTime = '08:00';
    this.endTime = '17:00';
  }
}
