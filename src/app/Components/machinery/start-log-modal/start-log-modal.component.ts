import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NgbActiveModal, NgbCalendar, NgbDateStruct, NgbTimeStruct } from '@ng-bootstrap/ng-bootstrap';
import { Observable, finalize } from 'rxjs';
import { Site } from '../../../Models/site.models';
import { SiteService } from '../../../Services/site.service';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { MachineryService } from '../../../Services/machinery.service';

@Component({
  selector: 'app-start-log-modal',
  standalone: false,
  templateUrl: './start-log-modal.component.html',
  styleUrl: './start-log-modal.component.scss'
})
export class StartLogModalComponent {
  @Input() machineryId!: number;
  @Input() machineryNumber!: string;

  startForm: FormGroup;
  sites$!: Observable<Site[]>;
  isSubmitting = false;
  selectedFile: File | null = null;
  meridian = true;

  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private logService: MachineryService,
    private siteService: SiteService,
    private snackBar: SnackBarService,
    private calendar: NgbCalendar
  ) {
    const now = new Date();
    this.startForm = this.fb.group({
      siteId: [null, Validators.required],
      operatorName: ['', Validators.required],
      // startTime: [new Date().toISOString().substring(0, 16), Validators.required],
      startDate: [this.calendar.getToday(), Validators.required], // For NgbDatepicker
      startTime: [{ hour: now.getHours(), minute: now.getMinutes() }, Validators.required],
      startReading: [null, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.sites$ = this.siteService.getSites();
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files?.[0] || null;
  }


  onSave(): void {
    if (this.startForm.invalid) { this.snackBar.showError("Please fill all required fields."); return; }
    this.isSubmitting = true;

    const formValue = this.startForm.value;
    const date: NgbDateStruct = formValue.startDate;
    const time: NgbTimeStruct = formValue.startTime;
    const combinedStartTime = new Date(date.year, date.month - 1, date.day, time.hour, time.minute);

    const formData = new FormData();
    formData.append('siteId', formValue.siteId);
    formData.append('operatorName', formValue.operatorName);
    formData.append('startReading', formValue.startReading);
    formData.append('startTime', combinedStartTime.toISOString());

    if (this.selectedFile) {
      formData.append('photoStart', this.selectedFile, this.selectedFile.name);
    }

    this.logService.startSession(this.machineryId, formData)
      .pipe(finalize(() => this.isSubmitting = false))
      .subscribe(() => {
        this.snackBar.showSuccess("Session started successfully!");
        this.activeModal.close(true);
      });
  }
}
