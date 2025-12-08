
// Components
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './Components/login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HomeComponent } from './Components/home/home.component';
import { SidebarComponent } from './Components/sidebar/sidebar.component';
import { PageNotFoundComponent } from './Components/page-not-found/page-not-found.component';
import { HomeContentComponent } from './Components/home/home-content/home-content.component';
import { SalarySlipComponent } from './Components/salary-slip/salary-slip.component';
import { StocksComponent } from './Components/stocks/stocks.component';
import { ExpensesComponent } from './Components/expenses/expenses.component';

import { AttendanceMainComponent } from './Components/attendance/attendance-main/attendance-main.component';
import { MyAttendanceComponent } from './Components/attendance/my-attendance/my-attendance.component';
import { OthersAttendanceComponent } from './Components/attendance/others-attendance/others-attendance.component';
import { UserListComponent } from './Components/userManagement/user-list/user-list.component';
import { UserFormComponent } from './Components/userManagement/user-form/user-form.component';

import { UserMainComponent } from './Components/userManagement/user-main/user-main.component';
import { SiteMainComponent } from './Components/SiteManagement/site-main/site-main.component';
import { ViewSitesComponent } from './Components/SiteManagement/view-sites/view-sites.component';

import { AssignSitesComponent } from './Components/SiteManagement/assign-sites/assign-sites.component';
import { SiteFormComponent } from './Components/SiteManagement/site-form/site-form.component';



// styles 
import { MatSnackBarModule } from '@angular/material/snack-bar'
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
// import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { NgbAccordionModule, NgbCollapseModule, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatIconModule } from '@angular/material/icon';


//Others
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AuthService } from './Services/auth.service';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors, withInterceptorsFromDi } from '@angular/common/http';


import { BaseChartDirective } from 'ng2-charts';
import { jwtInterceptor } from './interceptors/jwt.interceptor';


import {MatListModule, MatListOption, MatSelectionList} from '@angular/material/list';
import {MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { GlobalErrorInterceptor } from './interceptors/global-error.interceptor';
import { AttendanceActionsComponent } from './Components/attendance/attendance-actions/attendance-actions.component';
import { AddWorkScheduleComponent } from './Components/home/add-work-schedule/add-work-schedule.component';
// import { WorkerListComponent } from './Components/workers/worker-list/worker-list.component';
// import { WorkerFormComponent } from './Components/workers/worker-form/worker-form.component';
import { ContractorManagementComponent } from './Components/contractors/contractor-management/contractor-management.component';
import { TaskManagementComponent } from './Components/tasks/task-management/task-management.component';
import { DailyWorkBoardComponent } from './Components/work-board/daily-work-board/daily-work-board.component';
import { NgbDateToIsoPipe } from './pipe/ngb-date-to-iso.pipe';
import { SiteSelectorComponent } from './Components/work-board/site-selector/site-selector.component';
import { AssignmentListComponent } from './Components/work-board/assignment-list/assignment-list.component';
import { AddAssignmentModalComponent } from './Components/work-board/add-assignment-modal/add-assignment-modal.component';
import { ContractorFormComponent } from './Components/contractors/contractor-form/contractor-form.component';
// import { SubcategorySelectorComponent } from './Shared-Component/subcategory-selector/subcategory-selector.component';
import { FilterSubcategoriesPipe } from './pipe/filter-subcategories.pipe';
import { SharedModule } from './Shared-Component/shared.module';
import { WorkBoardModule } from './Components/work-board/work-board.module';
import { WokerSiteAssignmentComponent } from './Components/workers/woker-site-assignment/woker-site-assignment.component';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatCardModule} from '@angular/material/card';
import { MachineryMainComponent } from './Components/machinery/machinery-main/machinery-main.component';
import { AddMachineryComponent } from './Components/machinery/add-machinery/add-machinery.component';
import { ViewMachineryComponent } from './Components/machinery/view-machinery/view-machinery.component';
import { StartLogModalComponent } from './Components/machinery/start-log-modal/start-log-modal.component';
import { EndLogModalComponent } from './Components/machinery/end-log-modal/end-log-modal.component';
import { MachineryReportComponent } from './Components/reports/machinery-report/machinery-report.component';















@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    HomeComponent,
    SidebarComponent,
    PageNotFoundComponent,
    HomeContentComponent,
    SalarySlipComponent,
    StocksComponent,
    ExpensesComponent,
    AttendanceMainComponent,
    MyAttendanceComponent,
    OthersAttendanceComponent,
    UserListComponent,
    UserFormComponent,
    UserMainComponent,
    SiteMainComponent,
    ViewSitesComponent,
    
    AssignSitesComponent,
    SiteFormComponent,
    AttendanceActionsComponent,
    AddWorkScheduleComponent,
    // WorkerListComponent,
    // WorkerFormComponent,

    ContractorManagementComponent,
    TaskManagementComponent,
    // DailyWorkBoardComponent,
    NgbDateToIsoPipe,
    // SiteSelectorComponent,
    // AssignmentListComponent,
    // AddAssignmentModalComponent,
    ContractorFormComponent,
    // SubcategorySelectorComponent,
    FilterSubcategoriesPipe,
    WokerSiteAssignmentComponent,
    MachineryMainComponent,
    AddMachineryComponent,
    ViewMachineryComponent,
    StartLogModalComponent,
    EndLogModalComponent,
    MachineryReportComponent
  
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    NgbModule,
    FormsModule,
    MatIconModule,
    BaseChartDirective,
    NgbCollapseModule,
    MatListModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    NgbAccordionModule ,
    SharedModule,
    WorkBoardModule ,
    MatCardModule, 
  MatFormFieldModule, 
  MatInputModule, 
  MatIconModule, 
  MatListModule,
  MatSelectionList,
  MatListOption,
  MatButtonModule,
  MatTooltipModule
  ],
  providers: [
    provideAnimationsAsync(),
     provideHttpClient(withInterceptors([jwtInterceptor])) ,
    // providePrimeNG({
    //     theme: {
    //         preset: Aura
    //     }
    // }),
    AuthService,
    provideHttpClient(withInterceptorsFromDi()), // Ensure this is present
    {
      provide: HTTP_INTERCEPTORS,
      useClass: GlobalErrorInterceptor,
      multi: true,
    },
    // provideHttpClient(),
    // {
    //   provide: HTTP_INTERCEPTORS,
    //   useValue: jwtInterceptor, // Use 'useValue' for functions
    //   multi: true
    // }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
