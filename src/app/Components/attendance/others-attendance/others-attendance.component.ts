import { Component, inject, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbCalendar, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { TodayPresence, ManagerSite, SitePresenceDetails, AdminSiteSummary, UserAttendanceDetail } from '../../../Models/attendance.models';
import { AttendanceService } from '../../../Services/attendance.service';
import { TokenService } from '../../../Services/token.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-others-attendance',
  standalone: false,
  templateUrl: './others-attendance.component.html',
  styleUrl: './others-attendance.component.scss'
})
export class OthersAttendanceComponent {
  modalService = inject(NgbModal);
  calendar = inject(NgbCalendar);
  tokenService = inject(TokenService);


  @ViewChild('detailsModalContent') detailsModalTemplateRef!: TemplateRef<any>;
  modalTitle = '';
  isModalLoading = false;
  modalDetails: UserAttendanceDetail[] = [];


  currentUserId: string;
  userRole: string;
  isLoading = false;


  supervisorPresence: TodayPresence | null = null;

  managerSites: ManagerSite[] = [];
  selectedSiteId: number | null = null;
  siteDetails: SitePresenceDetails | null = null;
  isSiteDetailsLoading = false;


  adminSummary: AdminSiteSummary[] = [];
  adminSelectedDate: NgbDateStruct;



  constructor(private attendanceService: AttendanceService) {
    this.currentUserId = this.tokenService.getUserId()!;
    this.userRole = this.tokenService.getUserRole()!;
    this.adminSelectedDate = this.calendar.getToday();
  }

  ngOnInit(): void {
    this.fetchRoleSpecificData();
  }
  private fetchRoleSpecificData(): void {
    if (this.userRole === 'Supervisor') {
      this.attendanceService
        .getTodaysPresenceForSupervisor()
        .subscribe(
          data => this.supervisorPresence = data
        );
    } else if (this.userRole === 'Manager') {
      this.attendanceService
        .getManagerSites()
        .subscribe(
          data => this.managerSites = data
        );
    } else if (this.userRole === 'Admin' || this.userRole === 'SuperAdmin') {
      this.fetchAdminSummary();
    }
  }

  showDetailsModal(siteId: number, role?: string, title?: string): void {
    if (!siteId) return;

    this.modalTitle = title || 'Attendance Details';
    this.modalDetails = [];
    this.isModalLoading = true;


    this.modalService.open(this.detailsModalTemplateRef, {
      size: 'xl',
      scrollable: true,
      centered: true
    });


    this.attendanceService.getSiteDailyDetails(siteId, role).subscribe({
      next: (data) => {
        this.modalDetails = data;
        this.isModalLoading = false;
      },
      error: (err) => {
        console.error('Failed to load modal details:', err);
        this.isModalLoading = false;
      }
    });
  }

  fetchAdminSummary(): void {
    this.isLoading = true;
    const jsDate = this.ngbToJsDate(this.adminSelectedDate);

    if (!jsDate) {
      this.isLoading = false;
      return;
    }
    this.attendanceService.getAdminSummary(jsDate)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe(summary => this.adminSummary = summary);
  }

  fetchSiteDetails(): void {
    if (!this.selectedSiteId) return;
    this.isSiteDetailsLoading = true;
    this.siteDetails = null;
    this.attendanceService.getSitePresenceDetails(this.selectedSiteId)
      .pipe(finalize(() => this.isSiteDetailsLoading = false))
      .subscribe(details => this.siteDetails = details);
  }

  private ngbToJsDate(ngbDate: NgbDateStruct): Date {
    if (!ngbDate) {
      return null!;
    }
    return new Date(Date.UTC(ngbDate.year, ngbDate.month - 1, ngbDate.day));
  }

}
