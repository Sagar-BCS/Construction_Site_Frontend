import { formatDate } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, BehaviorSubject, switchMap, finalize } from 'rxjs';
import { WorkerDocument } from '../../../Models/worker.models';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { WorkerService } from '../../../Services/worker.service';
import { APP_ROUTES } from '../../../route.constants';
import { Contractor } from '../../../Models/contractor.models';
import { ContractorService } from '../../../Services/contractor.service';
import saveAs from 'file-saver';

@Component({
  selector: 'app-worker-form',
  standalone: false,
  templateUrl: './worker-form.component.html',
  styleUrl: './worker-form.component.scss'
})
export class WorkerFormComponent {
  public readonly appRoutes = APP_ROUTES;

  workerForm: FormGroup;
  isEditMode = false;
  isLoading = false;
  isSubmitting = false;
  private workerId: number | null = null;


  documents$!: Observable<WorkerDocument[]>;
  private refreshDocuments$ = new BehaviorSubject<void>(undefined);
  selectedFile: File | null = null;
  documentType: string = '';
  isUploading = false;

  workerCategories = [
    { id: 0, name: 'Unskilled' },
    { id: 1, name: 'Semi-skilled' },
    { id: 2, name: 'Skilled' },
  ];

  contractors$!: Observable<Contractor[]>;

  constructor(
    private fb: FormBuilder,
    private workerService: WorkerService,
    private contractorService: ContractorService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: SnackBarService
  ) {
    this.workerForm = this.fb.group({

      name: ['', [Validators.required, Validators.minLength(2)]],
      dateOfBirth: ['', Validators.required],
      phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],

      workerCategory: [null, Validators.required],
      contractorId: [null],

      idProofType: [''],
      idProofNumber: [''],
      bankAccountNumber: [''],
      bankIfscCode: [''],
      bankName: [''],
      subcategoryName: [null],
      
    });
  }

  ngOnInit(): void {
    this.contractors$ = this.contractorService.getContractors();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.workerId = Number(id);
      this.loadWorkerData();


      this.documents$ = this.refreshDocuments$.pipe(
        switchMap(() => this.workerService.getDocuments(this.workerId!))
      );
    }
  }

  loadWorkerData(): void {
    if (!this.workerId) return;
    this.isLoading = true;
    this.workerService.getWorkerById(this.workerId)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe(worker => {

        const dob = formatDate(worker.dateOfBirth, 'yyyy-MM-dd', 'en-US');
        
        this.workerForm.patchValue({ ...worker, dateOfBirth: dob });
        console.log(this.workerForm.value);
      });
  }

  onSubmit(): void {
    if (this.workerForm.invalid) {
      this.snackBar.showError('Please fill all required fields correctly.');

      this.workerForm.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    const formValue = this.workerForm.value;
    console.log("Submitting form value:", this.workerForm.value);

    const operation = this.isEditMode
      ? this.workerService.updateWorker(this.workerId!, formValue)
      : this.workerService.createWorker(formValue);

    operation.pipe(finalize(() => this.isSubmitting = false))
      .subscribe(() => {
        const message = this.isEditMode ? 'Worker updated successfully!' : 'Worker created successfully!';
        this.snackBar.showSuccess(message);
        this.router.navigate([this.appRoutes.WORKER]);
      });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  uploadDocument(): void {
    if (!this.selectedFile || !this.workerId || !this.documentType) {
      this.snackBar.showError("Please select a file and enter a document type.");
      return;
    }

    this.isUploading = true;
    const formData = new FormData();
    formData.append('file', this.selectedFile, this.selectedFile.name);
    formData.append('documentType', this.documentType);

    this.workerService.uploadDocument(this.workerId, formData)
      .pipe(finalize(() => this.isUploading = false))
      .subscribe(() => {
        this.snackBar.showSuccess('Document uploaded successfully!');
        this.refreshDocuments$.next(); 
        
        this.selectedFile = null;
        this.documentType = '';
        
      });
  }
  downloadDocument(doc: WorkerDocument): void {
    this.workerService.downloadDocument(doc.documentId).subscribe(blob => {
      saveAs(blob, doc.fileName); 
    });
  }

  deleteDocument(doc: WorkerDocument): void {
    this.snackBar.optionSnackbar(`Delete "${doc.fileName}"? This cannot be undone.`, 'Yes, Delete')
      .subscribe(confirmed => {
        if (confirmed) {
          this.workerService.deleteDocument(doc.documentId).subscribe(() => {
            this.snackBar.showSuccess('Document deleted.');
            this.refreshDocuments$.next(); 
          });
        }
      });
  }
}
