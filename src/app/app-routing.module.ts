import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Components/home/home.component';
import { PageNotFoundComponent } from './Components/page-not-found/page-not-found.component';
import { LoginComponent } from './Components/login/login.component';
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
import { SiteFormComponent } from './Components/SiteManagement/site-form/site-form.component';
import { AssignSitesComponent } from './Components/SiteManagement/assign-sites/assign-sites.component';
import { WorkerFormComponent } from './Components/workers/worker-form/worker-form.component';
import { WorkerListComponent } from './Components/workers/worker-list/worker-list.component';
import { ContractorManagementComponent } from './Components/contractors/contractor-management/contractor-management.component';
import { TaskManagementComponent } from './Components/tasks/task-management/task-management.component';
import { DailyWorkBoardComponent } from './Components/work-board/daily-work-board/daily-work-board.component';
import { WeeklyWorkBoardComponent } from './Components/work-board/weekly-work-board/weekly-work-board.component';
import { WokerSiteAssignmentComponent } from './Components/workers/woker-site-assignment/woker-site-assignment.component';
import { ViewMachineryComponent } from './Components/machinery/view-machinery/view-machinery.component';
import { AddMachineryComponent } from './Components/machinery/add-machinery/add-machinery.component';
import { MachineryMainComponent } from './Components/machinery/machinery-main/machinery-main.component';
import { MachineryReportComponent } from './Components/reports/machinery-report/machinery-report.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'Home',
    component: HomeComponent,
    children: [
      { path: 'Home', redirectTo: '', component: HomeComponent, },
      {
        path: 'Attendance',
        component: AttendanceMainComponent,
        children: [
          { path: '', redirectTo: 'my-report', pathMatch: 'full' },

          { path: 'my-report', component: MyAttendanceComponent },
          { path: 'others-reports', component: OthersAttendanceComponent }
        ]
      },
      { path: 'Leave', component: PageNotFoundComponent },
      { path: 'SalarySlip', component: SalarySlipComponent },
      { path: 'Stocks', component: StocksComponent },
      { path: 'expenses', component: ExpensesComponent },
      {
        path: 'User-Manager', component: UserMainComponent,
        children: [
          { path: '', component: UserListComponent },
          { path: 'add', component: UserFormComponent },
          { path: 'edit/:id', component: UserFormComponent },
        ]
      },


      {
        path: 'machinerys',
        component: MachineryMainComponent,
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          {
            path: 'list',
            component: ViewMachineryComponent
          },
          {
            path: 'add',
            component: AddMachineryComponent
          },
          { path: 'edit/:id', 
            component: AddMachineryComponent, 
          }

        ]
      },

      {
        path: 'sites',
        component: SiteMainComponent,
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          {
            path: 'list',
            component: ViewSitesComponent
          },
          {
            path: 'add',
            component: SiteFormComponent
          },
          {
            path: 'edit/:id',
            component: SiteFormComponent
          },
          {
            path: 'assign/:id',
            component: AssignSitesComponent
          },
          {
            path: 'assign-workers/:id',
            component: WokerSiteAssignmentComponent,
          }
        ]
      },


      { path: 'contractors', component: ContractorManagementComponent },
      {
        path: 'tasks',
        component: TaskManagementComponent,
      },

      {
        path: 'daily-task-board',
        component: DailyWorkBoardComponent,
      },
      {
        path: 'weekly-task-board',
        component: WeeklyWorkBoardComponent
      },
      { path: 'workers', loadChildren: () => import('./Components/workers/workers.module').then(m => m.WorkersModule) },
      { path: 'work-board', loadChildren: () => import('./Components/work-board/work-board.module').then(m => m.WorkBoardModule) },

      {
        path: 'reports/machinery-usage',
        component: MachineryReportComponent


      },

    ],
  },


  {
    path: '**',
    component: PageNotFoundComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
