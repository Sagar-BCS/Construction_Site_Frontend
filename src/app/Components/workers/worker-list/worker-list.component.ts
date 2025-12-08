import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { WorkerService } from '../../../Services/worker.service';
import { WorkerModel } from '../../../Models/worker.models';
import { APP_ROUTES } from '../../../route.constants';

@Component({
  selector: 'app-worker-list',
  standalone: false,
  templateUrl: './worker-list.component.html',
  styleUrl: './worker-list.component.scss'
})
export class WorkerListComponent {
  public readonly appRoutes = APP_ROUTES;
  
  workers$!: Observable<WorkerModel[]>;

  constructor(
    private workerService: WorkerService,
    private snackBar: SnackBarService
  ) {}

  ngOnInit(): void {
    this.loadWorkers();
  }

  loadWorkers(): void {
    this.workers$ = this.workerService.getWorkers();
  }

  deleteWorker(workerId: number, workerName: string): void {
    const message = `Are you sure you want to delete the profile for ${workerName}?`;
    this.snackBar.optionSnackbar(message, 'Delete', 'Cancel').subscribe((confirmed: any) => {
      if (confirmed) {
        this.workerService.deleteWorker(workerId).subscribe({
          next: () => {
            this.snackBar.showSuccess('Worker profile deleted successfully.');
            this.loadWorkers(); 
          },
          error: () => {
            
          }
        });
      }
    });
  }
}
