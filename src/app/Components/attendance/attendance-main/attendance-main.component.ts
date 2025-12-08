import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TokenService } from '../../../Services/token.service';
import { APP_ROUTES } from '../../../route.constants';

@Component({
  selector: 'app-attendance-main',
  standalone: false,
  templateUrl: './attendance-main.component.html',
  styleUrl: './attendance-main.component.scss'
})
export class AttendanceMainComponent {
  public readonly appRoute = APP_ROUTES;
  
  tokenService = inject(TokenService);
  router = inject(Router);
  
  userRole: string;

  showMyReportTab = false;
  showOthersReportTab = false;

  constructor() {
    this.userRole = this.tokenService.getUserRole()!;
  }

  ngOnInit(): void {
    this.setupTabs();
    this.setDefaultRouteForRole();
  }

  private setupTabs(): void {
    const role = this.userRole;
    this.showMyReportTab = (role !== 'Admin' && role !== 'SuperAdmin');
    this.showOthersReportTab = (role !== 'Employee');
  }

  private setDefaultRouteForRole(): void {
    if (!this.showMyReportTab) {
      this.router.navigate([this.appRoute.OTHERS_ATTENDANCE]);
    }
  }
}
