import { Component } from '@angular/core';
import { BehaviorSubject, combineLatest, finalize, map, Observable, startWith } from 'rxjs';
import { SalarySlip } from '../../Models/salarySlip.models';
import { SalarySlipService } from '../../Services/salary-slip.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { environment } from '../../../environments/environment';
import { SnackBarService } from '../../Services/snack-bar.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TokenService } from '../../Services/token.service';

@Component({
  selector: 'app-salary-slip',
  standalone: false,
  templateUrl: './salary-slip.component.html',
  styleUrl: './salary-slip.component.scss'
})
export class SalarySlipComponent {
  userId:string;
  userRole:string;
  isManagerOrAdmin: boolean = false;
  showAdminActions: boolean = false;

  private salarySlipsMasterList$ = new BehaviorSubject<SalarySlip[]>([]);

  
  filteredSlips$!: Observable<SalarySlip[]>;
  uniqueSiteNames$!: Observable<string[]>;

  selectedSlip: SalarySlip | null = null;
  isDownloading = false;

  filterForm: FormGroup;
  isLoading = true;
  pdfLoading = false;
  pdfError = false;
  
  private activeModal: NgbModalRef | null = null;
  modalFilePath: SafeResourceUrl | null = null;
  isPdf = false;

  constructor(
    private salaryService: SalarySlipService,
    private fb: FormBuilder,
    private modalService: NgbModal,
    private sanitizer: DomSanitizer,
    private snackBar: SnackBarService,
    private tokenService: TokenService
  ) { 
    this.userId = tokenService.getUserId()!;
    this.userRole = tokenService.getUserRole()!;

    this.filterForm = this.fb.group({
      search: [''],
      siteName: ['all'],
      role: ['all']
    });
  }

  ngOnInit(): void {
    this.setRolePermissions();
    this.loadSalarySlips();
    this.setupFiltering();
  }

  

onPdfLoaded() {
    this.pdfLoading = false;
    this.pdfError = false;
}

onPdfError() {
    this.pdfLoading = false;
    this.pdfError = true;
    this.snackBar.showError('Failed to load PDF. Try downloading instead.');
}
  setRolePermissions(): void {
    const managerAdminRoles = ['Manager', 'Admin', 'SuperAdmin'];
    this.isManagerOrAdmin = managerAdminRoles.includes(this.userRole);
    this.showAdminActions = this.userRole === 'Admin' || this.userRole === 'SuperAdmin';
  }
  loadSalarySlips(): void {
    this.isLoading = true;
    this.salaryService.getSlipsForUser().subscribe({
      
      next: slips => {
        const mappedSlips = slips.map(s => ({ ...s, siteName: s.siteName || 'Unassigned' }));
        this.salarySlipsMasterList$.next(mappedSlips);
        this.isLoading = false;
      },
      error: err => {
        this.snackBar.showError("Failed to load salary slips.", err);
        this.isLoading = false;
      }
    });
  }
  setupFiltering(): void {
    this.uniqueSiteNames$ = this.salarySlipsMasterList$.pipe(
      map(slips => [...new Set(slips.map(s => s.siteName))].sort())
    );

    this.filteredSlips$ = combineLatest([
      this.salarySlipsMasterList$,
      this.filterForm.valueChanges.pipe(startWith(this.filterForm.value))
    ]).pipe(
      map(([slips, filters]) => {
        const searchTerm = filters.search?.toLowerCase() || '';
        
        return slips.filter(slip => {
          const siteMatch = filters.siteName === 'all' || slip.siteName === filters.siteName;
          const roleMatch = filters.role === 'all' || slip.userRole === filters.role;
          const searchMatch = !searchTerm || slip.userName.toLowerCase().includes(searchTerm);

          return siteMatch && roleMatch && searchMatch;
        });
      })
    );
  }
  resetFilters(): void {
    this.filterForm.reset({
      search: '',
      siteName: 'all',
      role: 'all'
    });
  }

  showDetails(slip: SalarySlip): void {
    this.selectedSlip = slip;
  }

  openFileViewerModal(content: any, slip: SalarySlip): void {
    if (!slip.detailsUrl) return;

    this.selectedSlip = slip;
    this.isPdf = slip.detailsUrl.toLowerCase().endsWith('.pdf');
    this.pdfLoading = this.isPdf;
    this.pdfError = false;

    const backendUrl = environment.noApiUrl;
    // const fullPath = backendUrl + slip.detailsUrl;
    // const fullPath = `${backendUrl}${slip.detailsUrl}?v=${Date.now()}`;
    const fullPath = `${backendUrl}${slip.detailsUrl}?v=${Date.now()}#toolbar=0&navpanes=0`;

    this.modalFilePath = this.sanitizer.bypassSecurityTrustResourceUrl(fullPath);
    this.activeModal = this.modalService.open(content, { size: 'lg', centered: true });
  }

  

  
  downloadPdf(): void {
    if (!this.selectedSlip?.detailsUrl) {
      return;
    }

    this.isDownloading = true;

    this.salaryService.downloadPayslip(this.selectedSlip.detailsUrl)
      .pipe(
        finalize(() => this.isDownloading = false)
      )
      .subscribe(
        (response) => {

          const reader = new FileReader();
          reader.onloadend = () => {

            const base64data = reader.result;

            const a = document.createElement('a');

            a.href = base64data as string;

            a.download = `SalarySlip-${this.selectedSlip!.month}-${this.selectedSlip!.year}.pdf`;

            document.body.appendChild(a);
            a.click();

            document.body.removeChild(a);
          };

          reader.readAsDataURL(response);
        },
        error => {
          console.error('Download failed:', error);
          this.snackBar.showError('Could not download the file.');
        }
      );
  }
}



