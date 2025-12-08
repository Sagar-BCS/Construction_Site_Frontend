import { Component, EventEmitter, Input, Output } from '@angular/core';
import { GroupedWorkAssignment, WorkAssignment } from '../../../Models/workAssignment.models';

@Component({
  selector: 'app-accordion',
  standalone: false,
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss'
})
export class AccordionComponent {


  @Input() assignments: GroupedWorkAssignment[] = [];
  @Output() statusUpdate = new EventEmitter<{ id: number, status: 'NotStarted' | 'InProgress' | 'Completed' }>();
  @Output() progressLog = new EventEmitter<WorkAssignment>();

  // activePanelId: string = 'panel-0';

  
  onUpdateStatus(id: number, status: 'NotStarted' | 'InProgress' | 'Completed'): void {
    this.statusUpdate.emit({ id, status });
  }

  onLogProgress(assignment: WorkAssignment): void {
    this.progressLog.emit(assignment);
  }
}
