import { Component } from '@angular/core';
import { Observable, of, shareReplay, startWith, Subject, switchMap } from 'rxjs';
import { SiteStock, StockRequest, MasterStockItem, SiteSupervisor } from '../../Models/stocks.models';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { StockService } from '../../Services/stock.service';
import { SnackBarService } from '../../Services/snack-bar.service';

@Component({
  selector: 'app-stocks',
  standalone: false,
  templateUrl: './stocks.component.html',
  styleUrl: './stocks.component.scss'
})
export class StocksComponent {
  private currentUserId!: number;
  currentSiteId: number | null = null;
  userSite: SiteSupervisor | null = null;

  siteStock$!: Observable<SiteStock[]>;
  stockRequests$!: Observable<StockRequest[]>;
  masterStockList$!: Observable<MasterStockItem[]>;

  private refreshRequests$ = new Subject<void>();


  requestForm: FormGroup;
  isSubmitting = false;

  constructor(
    private stockService: StockService, 
    private fb: FormBuilder,
    private snackBar: SnackBarService
  ) {
    this.requestForm = this.fb.group({
      stockItemID: ['', [Validators.required]],
      quantity: ['', [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    this.currentUserId = Number(localStorage.getItem('userId'));
    this.masterStockList$ = this.stockService.getMasterStockList();
    
    
    this.stockService.getSiteFromSupervisor()
      .subscribe({
        next: (response) => {
          
          if (response && response.siteId) {
            this.currentSiteId = response.siteId;
            // console.log( this.currentSiteId);
            this.loadDataForSite();
            this.requestForm.enable();
          } else {
            this.snackBar.showWarning("No site assigned to this supervisor.");
          }
        },
        error: (err) => {
          this.snackBar.showError("Error fetching supervisor's site:", err);
        }
      });
  }


  loadDataForSite(): void {
    if (!this.currentSiteId) {
      return; 
    }
    
    this.siteStock$ = this.stockService.getStockForSite(this.currentSiteId);
    
    this.stockRequests$ = this.refreshRequests$.pipe(
      startWith(null), 
      switchMap(() => this.stockService.getStockRequests(this.currentSiteId!)) 
    );
  }
  onSubmitRequest(): void {
    if (this.requestForm.invalid || this.isSubmitting) {
      return;
    }
    this.isSubmitting = true;

    this.stockService.createStockRequest( this.requestForm.value)
      .subscribe({
        next: () => {
          this.snackBar.showSuccess('Request submitted successfully');
          this.requestForm.reset();
          this.refreshRequests$.next();
          this.isSubmitting = false;
        },
        error: (err) => {
          this.snackBar.showError('Failed to submit request', err);
          this.isSubmitting = false;
        }
      });
  }
}
