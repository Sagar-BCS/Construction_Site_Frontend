import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { SafeResourceUrl, DomSanitizer } from '@angular/platform-browser';
import { NgbModalRef, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BehaviorSubject, Observable, Subject, Subscription, combineLatest, map, startWith, switchMap, take, tap } from 'rxjs';
import {  AssignableSite,  ExpenseView } from '../../Models/expanse.models';
import { ExpensesService } from '../../Services/expenses.service';
import { SiteService } from '../../Services/site.service';

import { SnackBarService } from '../../Services/snack-bar.service';

import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';
import { TokenService } from '../../Services/token.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-expenses',
  standalone: false,
  templateUrl: './expenses.component.html',
  styleUrl: './expenses.component.scss'
})

export class ExpensesComponent {

  currentUserId: string;
  userRole: string;
  canAddExpenses = false;
  showAdminActions = false;


  private expensesMasterList$ = new BehaviorSubject<ExpenseView[]>([]);

  filteredExpenses$!: Observable<ExpenseView[]>;
  assignableSites$!: Observable<AssignableSite[]>;
  uniqueSiteNames$!: Observable<string[]>;

  displayedExpenses: ExpenseView[] = [];

  filterForm: FormGroup;
  expenseForm: FormGroup;

  isLoading = true;
  isSubmitted = false;
  showSiteSelectorInForm = false;

  private activeModal: NgbModalRef | null = null;
  modalFilePath: SafeResourceUrl | null = null;
  isPdf = false;
  //
  selectedBillFile: File | null = null;
  selectedProofFile: File | null = null;
  private paymentMethodSub: Subscription | undefined;
  

  constructor(
    private expenseService: ExpensesService,
    private fb: FormBuilder,
    private sanitizer: DomSanitizer,
    private modalService: NgbModal,
    private snackBar: SnackBarService,
    private tokenService: TokenService,
  ) {
    this.currentUserId = tokenService.getUserId()!;
    this.userRole = tokenService.getUserRole()!;

    this.filterForm = this.fb.group({
      search: [''],
      siteName: ['all'],
      role: ['all'],
      paymentMethod: ['all']
    });

    this.expenseForm = this.fb.group({
      expenseName: ['', Validators.required],
      details: ['', Validators.required],
      paymentMethod: ['Cash', Validators.required],
      billFile: [null],
      paymentProofFile: [null],
      siteId: [null]
    });
  }


  ngOnInit(): void {
    this.setRolePermissions();
    this.loadExpenses();
    this.setupFiltering();
    this.setupDynamicValidators();
    
  }

  ngOnDestroy(): void {
    this.paymentMethodSub?.unsubscribe();
  }

  setRolePermissions(): void {
    this.canAddExpenses = this.userRole === 'Employee' || this.userRole === 'Supervisor'|| this.userRole ==='Manager';
    this.showSiteSelectorInForm = this.userRole ==='Manager';
    this.showAdminActions = this.userRole === 'Admin' || this.userRole === 'SuperAdmin';

    if (this.canAddExpenses) {
      this.assignableSites$ = this.expenseService.getAssignableSites();
    }
  }


  loadExpenses(): void {
    this.isLoading = true;
    this.expenseService.getExpenses().pipe(
      tap(() => this.isLoading = false)
    ).subscribe({
      next: expenses => {
        this.expensesMasterList$.next(expenses);
      },
      error: err => {
        this.snackBar.showError("Failed to load expenses", err);
        this.isLoading = false;
      }
    });
  }


  setupFiltering(): void {
    this.uniqueSiteNames$ = this.expensesMasterList$.pipe(
      map(expenses => [...new Set(expenses.map(exp => exp.siteName))].sort())
    );


    this.filteredExpenses$ = combineLatest([
      this.expensesMasterList$,
      this.filterForm.valueChanges.pipe(startWith(this.filterForm.value))
    ]).pipe(
      map(([expenses, filters]) => {
        const searchTerm = filters.search?.toLowerCase() || '';
        const paymentFilter = filters.paymentMethod;
        return expenses.filter(exp => {
          const siteMatch = filters.siteName === 'all' || exp.siteName === filters.siteName;
          const roleMatch = filters.role === 'all' || exp.createdByUserRole === filters.role;
          const searchMatch = !searchTerm || exp.createdByUserName.toLowerCase().includes(searchTerm);
          const paymentMatch = paymentFilter === 'all' || exp.paymentMethod === paymentFilter;

          return siteMatch && roleMatch && searchMatch && paymentMatch;
        });
      }),
      tap(filteredExpenses => {
        this.displayedExpenses = filteredExpenses;
      })
    );
  }
  setupDynamicValidators(): void {
    const proofFileControl = this.expenseForm.get('paymentProofFile');
    this.paymentMethodSub = this.expenseForm.get('paymentMethod')?.valueChanges.subscribe(method => {
      if (method === 'UPI') {
        proofFileControl?.setValidators(Validators.required);
      } else {
        proofFileControl?.clearValidators();
        proofFileControl?.reset();
        this.selectedProofFile = null;
      }
      proofFileControl?.updateValueAndValidity();
    });
  }

  resetFilters(): void {
    this.filterForm.reset({  siteName: 'all',siteId: null, role: 'all' ,search: '', paymentMethod: 'all'});
  }

  openAddExpenseModal(content: any): void {
    this.expenseForm.reset({ paymentMethod: 'Cash' });
    this.selectedBillFile = null;
    this.selectedProofFile = null;
    this.isSubmitted = false;

    if (this.canAddExpenses) {
      this.assignableSites$.subscribe(sites => {
        this.showSiteSelectorInForm = sites.length > 1;
        if (this.showSiteSelectorInForm) {
          this.expenseForm.get('siteId')?.setValidators(Validators.required);
        } else {
          this.expenseForm.get('siteId')?.clearValidators();
        }
        this.expenseForm.get('siteId')?.updateValueAndValidity();
      });
    }

    this.activeModal = this.modalService.open(content, { centered: true });
  }

  onBillFileChange(event: any): void {
    this.selectedBillFile = event.target.files?.[0] || null;
  }

  onProofFileChange(event: any): void {
    this.selectedProofFile = event.target.files?.[0] || null;
    
  }



  onSubmit(): void {
    if (this.expenseForm.invalid) {
      this.expenseForm.markAllAsTouched();
      return;
    }
    this.isSubmitted = true;
    const formData = new FormData();
    const formValues = this.expenseForm.value;

    
    
    formData.append('expenseName', formValues.expenseName);
    formData.append('details', formValues.details);
    formData.append('paymentMethod', formValues.paymentMethod);
    if (this.showSiteSelectorInForm) {
      formData.append('siteID', formValues.siteId);
    }

    

    if (formValues.paymentMethod === 'UPI' && this.selectedProofFile) {
      formData.append('paymentProofFile', this.selectedProofFile, this.selectedProofFile.name);
    } 
    if (this.selectedBillFile) {
      formData.append('file', this.selectedBillFile, this.selectedBillFile.name);
    }
    
    
    this.expenseService.createExpense( formData).subscribe({
      next: (response) => {
        this.snackBar.showSuccess(response.message);
        
        
        this.activeModal?.close();
        this.loadExpenses();
      },
      error: (err) => {
        this.snackBar.showError("Expense submission failed", err);
        
        this.isSubmitted = false;
      }
    });
  }


  downloadAsExcel(): void {
    const expenses = this.displayedExpenses;
    if (!expenses.length) {
      this.snackBar.showError("No data available to export.");
      return;
    }

      const workbook = new Workbook();
      const worksheet = workbook.addWorksheet('Expenses');

      worksheet.columns = [
        { header: 'Site Name', key: 'siteName', width: 25 },
        { header: 'Expense', key: 'expenseName', width: 30 },
        { header: 'Details', key: 'details', width: 40 },
        { header: 'Payment Method', key: 'paymentMethod', width: 15 },
        { header: 'Created By', key: 'createdByUserName', width: 20 },
        { header: 'Created Date', key: 'createdAt', width: 22 }
      ];
      worksheet.getRow(1).font = { bold: true };

      const excelData = expenses.map(exp => ({
        siteName: exp.siteName,
        expenseName: exp.expenseName,
        details: exp.details,
        paymentMethod: exp.paymentMethod,
        createdByUserName: exp.createdByUserName,
        createdAt: new Date(exp.createdAt).toLocaleString()
      }));
      worksheet.addRows(excelData);

      workbook.xlsx.writeBuffer().then((buffer) => {
        const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8' });
        saveAs(blob, `Expenses_Report_${new Date().toISOString().slice(0, 10)}.xlsx`);
      });
  }

  
  openFileViewer(content: any, filePath: string): void {
    this.isPdf = filePath.toLowerCase().endsWith('.pdf');
    const backendUrl = environment.noApiUrl;
    this.modalFilePath = this.sanitizer.bypassSecurityTrustResourceUrl(backendUrl + filePath);
    this.activeModal = this.modalService.open(content, { size: 'lg', centered: true,backdrop: true });
  }

  performActionForAdmin(expenseId: number): void {
    alert(`Admin action triggered for Expense ID: ${expenseId}. Implement action here.`);
  }
  
}