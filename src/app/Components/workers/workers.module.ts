import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WorkersRoutingModule } from './workers-routing.module';

import { WorkerFormComponent } from './worker-form/worker-form.component';
import { WorkerListComponent } from './worker-list/worker-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../Shared-Component/shared.module';
import { WokerSiteAssignmentComponent } from './woker-site-assignment/woker-site-assignment.component';



@NgModule({
  declarations: [
    
    WorkerListComponent,
    WorkerFormComponent,
    // WokerSiteAssignmentComponent
  ],
  imports: [
    CommonModule,
    WorkersRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    SharedModule
  ]
})
export class WorkersModule { }
