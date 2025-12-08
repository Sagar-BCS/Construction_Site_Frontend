import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { WorkerFormComponent } from './worker-form/worker-form.component';
import { WorkerListComponent } from './worker-list/worker-list.component';

const routes: Routes = [
  {
    path: '',
    component: WorkerListComponent
  },
  {
    path: 'new',
    component: WorkerFormComponent
  },
  {
    path: 'edit/:id',
    component: WorkerFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WorkersRoutingModule { }
