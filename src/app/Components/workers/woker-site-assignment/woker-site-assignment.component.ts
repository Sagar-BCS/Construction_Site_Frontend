import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Site } from '../../../Models/site.models';
import { WorkerAssignment } from '../../../Models/worker.models';
import { SiteService } from '../../../Services/site.service';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { SiteAssignmentService } from '../../../Services/site-assignment.service';
import { CommonModule } from '@angular/common';
import { APP_ROUTES } from '../../../route.constants';

@Component({
  selector: 'app-woker-site-assignment',
  standalone: false,
  templateUrl: './woker-site-assignment.component.html',
  styleUrl: './woker-site-assignment.component.scss',
  // imports: [CommonModule]
})
export class WokerSiteAssignmentComponent {
  public readonly appRoute = APP_ROUTES;

  site: Site | null = null; 
  private currentSiteId!: number;

  private allAssignedWorkers: WorkerAssignment[] = [];
  private allAvailableWorkers: WorkerAssignment[] = [];

  filteredAssignedWorkers: WorkerAssignment[] = [];
  filteredAvailableWorkers: WorkerAssignment[] = [];

  availableFilter = '';
  assignedFilter = '';

  selectedToAssign = new Set<number>();
  selectedToUnassign = new Set<number>();

  constructor(
    private siteService: SiteService,
    private assignmentService: SiteAssignmentService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: SnackBarService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      this.router.navigate([this.appRoute.VIEW_SITES]); 
      return;
    }
    this.currentSiteId = +idParam;
    this.loadSiteDetails(this.currentSiteId);
    this.loadAssignmentData(this.currentSiteId);
  }

  loadSiteDetails(siteId: number): void {
    this.siteService.getSiteById(siteId).subscribe(siteData => this.site = siteData);
  }

  loadAssignmentData(siteId: number): void {
    this.assignmentService.getAssignmentsForWorker(siteId).subscribe(data => {
      this.allAssignedWorkers = data.assignedWorkers;
      this.allAvailableWorkers = data.availableWorkers;
      this.filterAvailable();
      this.filterAssigned();
    });
  }

  filterAvailable(): void {
    const filter = this.availableFilter.toLowerCase();
    this.filteredAvailableWorkers = !filter
      ? [...this.allAvailableWorkers]
      : this.allAvailableWorkers.filter(w => w.fullName.toLowerCase().includes(filter));
  }

  filterAssigned(): void {
    const filter = this.assignedFilter.toLowerCase();
    this.filteredAssignedWorkers = !filter
      ? [...this.allAssignedWorkers]
      : this.allAssignedWorkers.filter(w => w.fullName.toLowerCase().includes(filter));
  }

  toggleSelection(id: number, list: 'available' | 'assigned'): void {
    const selectionSet = list === 'available' ? this.selectedToAssign : this.selectedToUnassign;
    selectionSet.has(id) ? selectionSet.delete(id) : selectionSet.add(id);
  }

  isSelected(id: number, list: 'available' | 'assigned'): boolean {
    return (list === 'available' ? this.selectedToAssign : this.selectedToUnassign).has(id);
  }

  assign(): void {
    const toMove = this.allAvailableWorkers.filter(u => this.selectedToAssign.has(u.workerId));
    this.allAssignedWorkers = [...this.allAssignedWorkers, ...toMove].sort((a,b) => a.fullName.localeCompare(b.fullName));
    this.allAvailableWorkers = this.allAvailableWorkers.filter(u => !this.selectedToAssign.has(u.workerId));
    this.selectedToAssign.clear();
    this.filterAvailable();
    this.filterAssigned();
  }

  unassign(): void {
    const toMove = this.allAssignedWorkers.filter(u => this.selectedToUnassign.has(u.workerId));
    this.allAvailableWorkers = [...this.allAvailableWorkers, ...toMove].sort((a,b) => a.fullName.localeCompare(b.fullName));
    this.allAssignedWorkers = this.allAssignedWorkers.filter(u => !this.selectedToUnassign.has(u.workerId));
    this.selectedToUnassign.clear();
    this.filterAvailable();
    this.filterAssigned();
  }

  onSaveChanges(): void {
    const assignedIds = this.allAssignedWorkers.map(w => w.workerId);
    this.assignmentService.updateAssignmentsForWorker(this.currentSiteId, assignedIds).subscribe({
      next: () => {
        this.snackBar.showSuccess('Worker assignments saved successfully!');
        this.router.navigate([this.appRoute.VIEW_SITES]);
      }
    });
  }
}
