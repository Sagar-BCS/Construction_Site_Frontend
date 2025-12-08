import { ChangeDetectorRef, Component, inject, TemplateRef, ViewChild } from '@angular/core';
import { HomeContentService } from '../../../Services/home-content.service';
import { BehaviorSubject, Observable, switchMap, tap } from 'rxjs';
import { AttendanceRecord, SiteInformation, WorkSchedule } from '../../../Models/home.models';
import { TokenService } from '../../../Services/token.service';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-home-content',
  standalone: false,
  templateUrl: './home-content.component.html',
  styleUrl: './home-content.component.scss'
})
export class HomeContentComponent {
  homeService = inject(HomeContentService);
  tokenService = inject(TokenService);
  cdr = inject(ChangeDetectorRef);
  modalService = inject(NgbModal);

  userId: string;
  role: string;

  @ViewChild('addScheduleModalContent') private addScheduleModalContent!: TemplateRef<any>;
  @ViewChild('attendanceActionsModalContent') private attendanceActionsModalContent!: TemplateRef<any>;

  private activeModal: NgbModalRef | null = null;

  private refreshTrigger$ = new BehaviorSubject<void>(undefined);
  private refreshScheduleTrigger$ = new BehaviorSubject<void>(undefined);

  siteInfo: SiteInformation | null = null;
  googleMapsUrl: string | null = null;


  siteInfo$!: Observable<SiteInformation>;
  workSchedule$!: Observable<WorkSchedule>;
  attendanceHistory$!: Observable<AttendanceRecord[]>;




  constructor() {
    this.userId = this.tokenService.getUserId()!;
    this.role = this.tokenService.getUserRole()!;
  }

  ngOnInit(): void {



    this.siteInfo$ = this.homeService.getSiteInfo();
    // this.workSchedule$ = this.homeService.getWorkSchedule();
    this.workSchedule$ = this.refreshScheduleTrigger$.pipe(
      switchMap(() => this.homeService.getWorkSchedule())
    );
    // this.attendanceHistory$ = this.homeService.getAttendanceHistory();
    this.attendanceHistory$ = this.refreshTrigger$.pipe(
      switchMap(() => this.homeService.getAttendanceHistory())
    );

  }
  refreshAttendanceHistory(): void {
    this.refreshTrigger$.next();
    this.activeModal?.close();
  }
  refreshWorkSchedule(): void {
    console.log('New schedule added, refreshing work schedule list...');
    this.refreshScheduleTrigger$.next();
    this.activeModal?.close();
  }

  openAddScheduleModal(): void {
    this.activeModal = this.modalService.open(this.addScheduleModalContent, { centered: true, size: 'lg' });
  }

  openAttendanceActionsModal(): void {
    this.activeModal = this.modalService.open(this.attendanceActionsModalContent, { centered: true, size: 'md' });
  }
}
