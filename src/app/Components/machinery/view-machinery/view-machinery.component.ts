import { Component } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, startWith, debounceTime, combineLatest, tap, switchMap, BehaviorSubject, distinctUntilChanged } from 'rxjs';
import { MachineryDetail, MachineryType } from '../../../Models/machinery.models';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { VehicleService } from '../../../Services/vehicle.service';
import { APP_ROUTES } from '../../../route.constants';
import { EndLogModalComponent } from '../end-log-modal/end-log-modal.component';
import { StartLogModalComponent } from '../start-log-modal/start-log-modal.component';

@Component({
  selector: 'app-view-machinery',
  standalone: false,
  templateUrl: './view-machinery.component.html',
  styleUrl: './view-machinery.component.scss'
})
export class ViewMachineryComponent {
  public readonly appRoute = APP_ROUTES;

  
  machinery$!: Observable<MachineryDetail[]>;
  machineryTypes$!: Observable<MachineryType[]>;
  private refreshList$ = new BehaviorSubject<void>(undefined);
  
  filterForm: FormGroup;
  isLoading = true;

  constructor(
    private machineryService: VehicleService,
    private fb: FormBuilder,
    private router: Router,
    private modalService: NgbModal,
    private snackBar: SnackBarService
  ) {
    this.filterForm = this.fb.group({
      numberFilter: [''],
      typeFilter: [null]
    });
  }

  ngOnInit(): void {
  this.machineryTypes$ = this.machineryService.getMachineryTypes();

  const numberFilter$ = this.filterForm.get('numberFilter')!.valueChanges.pipe(
    startWith(''), 
    debounceTime(300),
    distinctUntilChanged()
  );
  const typeFilter$ = this.filterForm.get('typeFilter')!.valueChanges.pipe(startWith(null));

  this.machinery$ = combineLatest([
    this.refreshList$,
    numberFilter$,
    typeFilter$
  ]).pipe(
    tap(() => this.isLoading = true),
    switchMap(([_, number, typeId]) => 
      this.machineryService.getAllMachinery(number || undefined, typeId || undefined)
    ),
    tap(() => this.isLoading = false)
  );
}

  editMachinery(machineryId: number): void {
    this.snackBar.showWarning('Edit machinery is not implemented yet.');
    // this.router.navigate(['/machinery/edit', machineryId]);
  }

  deleteMachinery(machineryId: number, machineryNumber: string): void {
    this.snackBar.optionSnackbar(`Delete machinery ${machineryNumber}?`, 'Delete').subscribe(confirmed => {
      if (confirmed) {
       this.snackBar.showWarning('Delete machinery is not implemented yet.');
      }
    });
  }

  
  openStartLogModal(machinery: MachineryDetail): void {
    const modalRef = this.modalService.open(StartLogModalComponent);
    modalRef.componentInstance.machineryId = machinery.machineryID;
    modalRef.componentInstance.machineryNumber = machinery.machineryNumber;
    modalRef.result.then(success => {
      if (success) this.refreshList$.next();
    }).catch(() => {});
  }

  openEndLogModal(machinery: MachineryDetail): void {
    const modalRef = this.modalService.open(EndLogModalComponent);
    modalRef.componentInstance.sessionId = machinery.inProgressSessionId!;
    modalRef.componentInstance.machineryId = machinery.machineryID;
    modalRef.result.then(success => {
      if (success) this.refreshList$.next();
    }).catch(() => {});
  }
}
