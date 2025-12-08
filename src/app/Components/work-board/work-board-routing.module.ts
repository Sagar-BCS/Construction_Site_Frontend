import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DailyWorkBoardComponent } from './daily-work-board/daily-work-board.component';
import { WeeklyWorkBoardComponent } from './weekly-work-board/weekly-work-board.component';

const routes: Routes = [
  { path: 'daily', component: DailyWorkBoardComponent, title: 'Daily Work Board' },
  { path: 'weekly', component: WeeklyWorkBoardComponent, title: 'Weekly Work Board' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WorkBoardRoutingModule { }
