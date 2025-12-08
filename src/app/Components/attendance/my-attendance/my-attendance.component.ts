import { Component, inject } from '@angular/core';
import { NgbCalendar, NgbDate, NgbDateParserFormatter, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { AttendanceReport } from '../../../Models/attendance.models';
import { ChartConfiguration, ChartData, Chart, registerables } from 'chart.js';
import { AttendanceService } from '../../../Services/attendance.service';
import { TokenService } from '../../../Services/token.service';
import { finalize } from 'rxjs';
Chart.register(...registerables);

@Component({
  selector: 'app-my-attendance',
  standalone: false,
  templateUrl: './my-attendance.component.html',
  styleUrl: './my-attendance.component.scss'
})
export class MyAttendanceComponent {
  calendar = inject(NgbCalendar);
  formatter = inject(NgbDateParserFormatter);
  tokenService = inject(TokenService);

  currentUserId: string;
  isLoading = false;
  report: AttendanceReport | null = null;
  selectedFilter: 'daily' | 'monthly' | 'range' = 'daily';

  dailyDate: NgbDate;
  hoveredDate: NgbDate | null = null;
  fromDate: NgbDate | null;
  toDate: NgbDate | null = null;
  monthOptions: { text: string, value: string }[] = [];
  selectedMonth: string;


  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { x: {}, y: { min: 0 } },
    plugins: { legend: { display: false } }
  };
  public barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [{ data: [], label: 'Attendance %', backgroundColor: '#28a745', barPercentage: 0.5 }]
  };

  constructor(private attendanceService: AttendanceService) {
    this.currentUserId = this.tokenService.getUserId()!;
    // Initialize dates and months as you did before
    this.dailyDate = this.calendar.getPrev(this.calendar.getToday(), 'd', 1);
    this.generateMonthOptions();
    this.selectedMonth = this.monthOptions[0]?.value;
    this.fromDate = this.calendar.getPrev(this.calendar.getToday(), 'd', 7);
    this.toDate = this.calendar.getToday();
  }

  ngOnInit(): void {
    this.fetchReport();
  }

  onFilterChange(): void {
    this.fetchReport();
  }

  fetchReport(): void {
    this.isLoading = true;
    this.report = null;

    let startDate: Date;
    let endDate: Date | undefined;

    if (this.selectedFilter === 'daily') {
      if (!this.dailyDate)
        return;

      startDate = this.ngbToJsDate(this.dailyDate);

    }
    else if (this.selectedFilter === 'monthly') {
      if (!this.selectedMonth)
        return;

      const [year, month] = this.selectedMonth.split('-').map(Number);
      startDate = new Date(year, month - 1, 2);
      endDate = new Date(year, month, 1);

    }
    else if (this.selectedFilter === 'range') {
      if (!this.fromDate || !this.toDate) {
        this.isLoading = false;
        return;
      }

      startDate = this.ngbToJsDate(this.fromDate);
      endDate = this.ngbToJsDate(this.toDate);
    }
    else {
      this.isLoading = false;
      return;
    }

    this.attendanceService.getAttendanceReport(startDate, endDate)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (data) => {
          this.report = data;
          this.updateChart(data);
        },
        error: () => this.report = null,
      });
  }

  private updateChart(report: AttendanceReport): void {
    this.barChartData.labels = report.chartData.map(item => item.label);
    this.barChartData.datasets[0].data = report.chartData.map(item => item.value);
  }

  private generateMonthOptions(): void {
    const today = new Date();
    const options = [];


    for (let i = 0; i < 3; i++) {
      const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const monthName = date.toLocaleString('default', { month: 'long' });
      const year = date.getFullYear();


      options.push({
        text: `${monthName} ${year}`,
        value: `${year}-${String(date.getMonth() + 1).padStart(2, '0')}` // Format: YYYY-MM

      });


    }
    // const currentMonth = today.getMonth(); // 0-11
    // for (let i = currentMonth; i >= 0; i--) {
    //     const date = new Date(today.getFullYear(), i, 1);
    //     const monthName = date.toLocaleString('default', { month: 'long' });
    //     options.push({
    //         text: `${monthName} ${today.getFullYear()}`,
    //         value: `${today.getFullYear()}-${String(i + 1).padStart(2, '0')}`
    //     });
    // }


    this.monthOptions = options;
  }


  ///NGB Date Picker
  private ngbToJsDate(ngbDate: NgbDateStruct): Date {
    if (!ngbDate) {
      return null!;
    }
    return new Date(Date.UTC(ngbDate.year, ngbDate.month - 1, ngbDate.day));
  }

  onDateSelection(date: NgbDate) {
    if (!this.fromDate && !this.toDate) {
      this.fromDate = date;
    } else if (this.fromDate && !this.toDate && date && date.after(this.fromDate)) {
      this.toDate = date;
    } else {
      this.toDate = null;
      this.fromDate = date;
    }
  }

  isHovered(date: NgbDate) {
    return this.fromDate && !this.toDate && this.hoveredDate && date.after(this.fromDate) && date.before(this.hoveredDate);
  }

  isInside(date: NgbDate) {
    return this.toDate && date.after(this.fromDate) && date.before(this.toDate);
  }

  isRange(date: NgbDate) {
    return date.equals(this.fromDate) ||
      (this.toDate && date.equals(this.toDate)) ||
      this.isInside(date) ||
      this.isHovered(date);
  }
  validateInput(currentValue: NgbDate | null, input: string): NgbDate | null {
    const parsed = this.formatter.parse(input);
    console.log(parsed);

    return parsed && this.calendar.isValid(NgbDate.from(parsed)) ? NgbDate.from(parsed) : currentValue;
  }
}
