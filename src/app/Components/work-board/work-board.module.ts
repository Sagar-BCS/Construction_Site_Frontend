import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WorkBoardRoutingModule } from './work-board-routing.module';
import { AddAssignmentModalComponent } from './add-assignment-modal/add-assignment-modal.component';
import { AssignmentListComponent } from './assignment-list/assignment-list.component';
import { DailyWorkBoardComponent } from './daily-work-board/daily-work-board.component';
import { SiteSelectorComponent } from './site-selector/site-selector.component';
import { WeeklyWorkBoardComponent } from './weekly-work-board/weekly-work-board.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbDatepickerModule, NgbAccordionModule, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { AccordionComponent } from './accordion/accordion.component';



@NgModule({
  declarations: [
    DailyWorkBoardComponent,
    WeeklyWorkBoardComponent,
    SiteSelectorComponent,
    AssignmentListComponent,
    AddAssignmentModalComponent,
    AccordionComponent,
    
  ],
  imports: [
    CommonModule,
    WorkBoardRoutingModule,
    FormsModule,    
    ReactiveFormsModule,     
    NgbDatepickerModule,  
    NgbAccordionModule  ,
    NgbNavModule 
  ]
})
export class WorkBoardModule { }
