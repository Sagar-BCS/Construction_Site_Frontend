import { Component, Input } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, finalize } from 'rxjs';
import { InProgressSession } from '../../../Models/machinery.models';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { MachineryService } from '../../../Services/machinery.service';

@Component({
  selector: 'app-end-log-modal',
  standalone: false,
  templateUrl: './end-log-modal.component.html',
  styleUrl: './end-log-modal.component.scss'
})
export class EndLogModalComponent {
  @Input() sessionId!: number;
  @Input() machineryId!: number;

  endForm: FormGroup;
  inProgressSession$!: Observable<InProgressSession | null>;
  isSubmitting = false;
  selectedFile: File | null = null;

  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private logService: MachineryService,
    private snackBar: SnackBarService
  ) {
    this.endForm = this.fb.group({
      endTime: [new Date().toISOString().substring(0, 16), Validators.required],
      endReading: [null, [Validators.required, Validators.min(0)]],
      dieselAddedLiters: [null, [Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.inProgressSession$ = this.logService.getInProgressSession(this.machineryId);
  }

  onFileSelected(event: any): void { this.selectedFile = event.target.files?.[0] || null; }

  onSave(): void {
  if (this.endForm.invalid) { 
    this.snackBar.showError("Please fill all required fields."); 
    return; 
  }
  this.isSubmitting = true;

  
  const formValue = { ...this.endForm.value };
  if (formValue.dieselAddedLiters === null || formValue.dieselAddedLiters === '' || isNaN(formValue.dieselAddedLiters)) {
    formValue.dieselAddedLiters = 0;
  }

  const formData = new FormData();
  Object.keys(formValue).forEach(key => formData.append(key, formValue[key]));
  if (this.selectedFile) formData.append('photoEnd', this.selectedFile, this.selectedFile.name);

  this.logService.endSession(this.sessionId, formData)
    .pipe(finalize(() => this.isSubmitting = false))
    .subscribe(() => {
      this.snackBar.showSuccess("Session ended successfully!");
      this.activeModal.close(true);
    });
}
}
