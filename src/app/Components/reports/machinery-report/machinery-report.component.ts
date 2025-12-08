import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Observable, tap } from 'rxjs';
import { MachineryDetail } from '../../../Models/machinery.models';
import { MachineryUsageReport } from '../../../Models/reports.models';
import { Site } from '../../../Models/site.models';
import { MachineryService } from '../../../Services/machinery.service';
import { ReportService } from '../../../Services/report.service';
import { SiteService } from '../../../Services/site.service';
import { VehicleService } from '../../../Services/vehicle.service';

@Component({
  selector: 'app-machinery-report',
  standalone: false,
  templateUrl: './machinery-report.component.html',
  styleUrl: './machinery-report.component.scss'
})
export class MachineryReportComponent {
  reportForm: FormGroup;
  reportData$: Observable<MachineryUsageReport | null> | null = null;
  isLoading = false;

  // For filter dropdowns
  sites$!: Observable<Site[]>;
  machinery$!: Observable<MachineryDetail[]>;
  years: number[] = [];
  months = [
    { id: 1, name: 'January' }, { id: 2, name: 'February' }, { id: 3, name: 'March' },
    { id: 4, name: 'April' }, { id: 5, name: 'May' }, { id: 6, name: 'June' },
    { id: 7, name: 'July' }, { id: 8, name: 'August' }, { id: 9, name: 'September' },
    { id: 10, name: 'October' }, { id: 11, name: 'November' }, { id: 12, name: 'December' }
  ];

  constructor(
    private fb: FormBuilder,
    private reportService: ReportService,
    private siteService: SiteService,
    // private machineryService: MachineryService
    private machineryService: VehicleService
  ) {
    const today = new Date();
    this.reportForm = this.fb.group({
      year: [today.getFullYear(), Validators.required],
      month: [today.getMonth() + 1, Validators.required],
      siteId: [null],
      machineryId: [null]
    });

    
    for (let i = today.getFullYear(); i >= 2020; i--) {
      this.years.push(i);
    }
  }

  ngOnInit(): void {
    this.sites$ = this.siteService.getSites();
    this.machinery$ = this.machineryService.getAllMachinery();
  }

  onGenerateReport(): void {
    if (this.reportForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.reportData$ = this.reportService.getMachineryUsageReport(this.reportForm.value).pipe(
      tap(() => this.isLoading = false)
    );
  }
}
