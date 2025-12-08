import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { APP_ROUTES } from '../../../route.constants';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { VehicleService } from '../../../Services/vehicle.service';
import { BehaviorSubject, finalize, Observable } from 'rxjs';
import { MachineryType } from '../../../Models/machinery.models';

@Component({
  selector: 'app-add-machinery',
  standalone: false,
  templateUrl: './add-machinery.component.html',
  styleUrl: './add-machinery.component.scss'
})
export class AddMachineryComponent {
  public readonly appRoute = APP_ROUTES;

  machineryForm: FormGroup;
  isSubmitting = false;
  isEditMode = false;

  


  ownershipTypes = [{ id: 0, name: 'Own' }, { id: 1, name: 'Rental' }];
  usageTypes = [{ id: 0, name: 'Hours Based' }, { id: 1, name: 'Day Based' }];
  statuses: string[] = ['Active', 'Inactive', 'Under Maintenance'];

  private vehicleTypesSubject = new BehaviorSubject<MachineryType[]>([]);
  machineryTypes$: Observable<MachineryType[]> = this.vehicleTypesSubject.asObservable();
  newMachineryTypeName: string = '';

  constructor(
    private fb: FormBuilder,
    private machineryService: VehicleService,
    private modalService: NgbModal,
    private snackBar: SnackBarService,
    private router: Router,
  ) {
    this.machineryForm = this.fb.group({
      machineryNumber: ['', Validators.required],
      machineryTypeID: [null, Validators.required],
      ownershipType: [0, Validators.required],

      status: ['Active', Validators.required],

      usageType: [null],
      // 'Our' fields
      engineNumber: [''],
      chassisNumber: [''],
      rcBookNumber: [''],
      registrationDate: [null],
      insuranceExpiryDate: [null],
      insuranceProvider: [''],
      pucExpiryDate: [null],
      taxPaidTill: [null],


      // 'Rental' fields
      ownerName: [''],
      ownerPhoneNumber: ['', Validators.pattern('^[0-9]{10}$')]
    });
  }

  ngOnInit(): void {
    this.setupConditionalValidation();
    this.loadMachineryTypes();
    this.machineryForm.get('ownershipType')!.updateValueAndValidity();
  }
  loadMachineryTypes(): void {
    this.machineryService.getMachineryTypes().subscribe(types => {
      this.vehicleTypesSubject.next(types);
    });
  }
  openAddTypeModal(content: any): void {
    this.newMachineryTypeName = '';
    this.modalService.open(content, { centered: true });
  }

  onSaveNewType(modal: any): void {
    if (!this.newMachineryTypeName.trim()) return;
    this.machineryService.addMachineryType({ typeName: this.newMachineryTypeName }).subscribe({
      next: (newType) => {
        this.loadMachineryTypes();
        modal.close();
        this.machineryForm.patchValue({ machineryTypeID: newType.machineryTypeID });
      }
    });
  }
  setupConditionalValidation(): void {
    const ownershipCtrl = this.machineryForm.get('ownershipType')!;
    const usageTypeCtrl = this.machineryForm.get('usageType')!;

    ownershipCtrl.valueChanges.subscribe(type => {
      
      const isRental = (type === 1); // 1 = Rental
      const isOur = (type === 0); // 0 = Our


      if (isRental) {
        // If Rental, make Usage Type required
        usageTypeCtrl.setValidators([Validators.required]);
        usageTypeCtrl.enable();
      } else {
        // If Our, clear Usage Type value and validators
        usageTypeCtrl.clearValidators();
        usageTypeCtrl.disable();
        usageTypeCtrl.reset();
      }
      usageTypeCtrl.updateValueAndValidity();
      const ourControls = ['engineNumber', 'rcBookNumber', 'registrationDate', 'insuranceProvider', 'insuranceExpiryDate'];
      const rentalControls = ['ownerName', 'ownerPhoneNumber'];

      ourControls.forEach(key => {
        const control = this.machineryForm.get(key)!;
        isOur ? control.setValidators([Validators.required]) : control.clearValidators();
        control.updateValueAndValidity();
      });

      rentalControls.forEach(key => {
        const control = this.machineryForm.get(key)!;
        !isOur ? control.setValidators([Validators.required]) : control.clearValidators();
        control.updateValueAndValidity();
      });
    });
  }
  onSubmit(): void {
    if (this.machineryForm.invalid) {
      this.machineryForm.markAllAsTouched();
      this.snackBar.showError('Please fill all required fields correctly.');
      return;
    }

    this.isSubmitting = true;


    this.machineryService.addMachinery(this.machineryForm.value).subscribe({
      next: () => {
        this.snackBar.showSuccess('Vehicle added successfully!');
        this.machineryForm.reset({ firstAidKitAvailable: false });
        this.router.navigate([this.appRoute.MACHINERY]);
      },
      error: (err) => {
        this.snackBar.showError('Failed to add vehicle. Error: ' + err.message);
      }
    });
  }
}
