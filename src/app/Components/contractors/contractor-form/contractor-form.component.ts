import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { Contractor, CreateContractor } from '../../../Models/contractor.models';
import { ContractorService } from '../../../Services/contractor.service';
import { SnackBarService } from '../../../Services/snack-bar.service';

@Component({
  selector: 'app-contractor-form',
  standalone: false,
  templateUrl: './contractor-form.component.html',
  styleUrl: './contractor-form.component.scss'
})
export class ContractorFormComponent {
   @Input() contractorToEdit: Contractor | null = null;
  // Emits an event when the form is successfully saved.
  @Output() saveSuccess = new EventEmitter<void>();

  contractorForm: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private contractorService: ContractorService,
    private snackBar: SnackBarService
  ) {
    this.contractorForm = this.fb.group({
      contractorName: ['', [Validators.required, Validators.minLength(3)]],
      company: [''],
      phoneNumber: ['', [Validators.pattern('^[0-9]{10}$')]]
    });
  }

  ngOnInit(): void {
    if (this.contractorToEdit) {
      this.contractorForm.patchValue(this.contractorToEdit);
    }
  }

  onSubmit(): void {
    if (this.contractorForm.invalid) {
      this.contractorForm.markAllAsTouched();
      this.snackBar.showError('Please fill in the form correctly.');
      return;
    }
    this.isSubmitting = true;
    this.saveContractor();
  }

  private saveContractor(): void {
    const formData: CreateContractor = this.contractorForm.value;

    const saveOperation = this.contractorToEdit
      ? this.contractorService.updateContractor(this.contractorToEdit.contractorId, formData)
      : this.contractorService.createContractor(formData);
    
    const successMessage = this.contractorToEdit ? 'Contractor updated successfully!' : 'Contractor added successfully!';

    saveOperation
      .pipe(finalize(() => this.isSubmitting = false))
      .subscribe(() => {
        this.snackBar.showSuccess(successMessage);
        this.saveSuccess.emit(); 
      });
  }
}
