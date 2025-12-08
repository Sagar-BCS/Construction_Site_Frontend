import { Component, TemplateRef, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Observable, BehaviorSubject, switchMap, finalize } from 'rxjs';
import { Contractor } from '../../../Models/contractor.models';
import { ContractorService } from '../../../Services/contractor.service';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-contractor-management',
  standalone: false,
  templateUrl: './contractor-management.component.html',
  styleUrl: './contractor-management.component.scss'
})
export class ContractorManagementComponent {

  @ViewChild('contractorModal') private contractorModal!: TemplateRef<any>;

  contractors$!: Observable<Contractor[]>;
  isSubmitting = false;

  // contractors$!: Observable<Contractor[]>;
  // contractorForm: FormGroup;
  // isSubmitting = false;
  selectedContractor: Contractor | null = null;

  private refresh$ = new BehaviorSubject<void>(undefined);

  constructor(
    private contractorService: ContractorService,
    private fb: FormBuilder,
    private snackBar: SnackBarService,
    private modalService: NgbModal
  ) {
  }

  ngOnInit(): void {
    this.contractors$ = this.refresh$.pipe(
      switchMap(() => this.contractorService.getContractors())
    );
  }

  openContractorModal(contractor: Contractor | null): void {
    this.selectedContractor = contractor;
    this.modalService.open(this.contractorModal, { centered: true });
  }
   handleSaveSuccess(): void {
    this.modalService.dismissAll(); 
    this.refresh$.next(); 
  }
  deleteContractor(contractor: Contractor): void {
    this.snackBar.optionSnackbar(`Are you sure you want to delete ${contractor.contractorName}?`, 'Yes, Delete')
      .subscribe(confirmed => {
        if (confirmed) {
          this.contractorService.deleteContractor(contractor.contractorId).subscribe(() => {
            this.snackBar.showSuccess('Contractor deleted.');
            this.refresh$.next();
          });
        }
      });
  }
}
