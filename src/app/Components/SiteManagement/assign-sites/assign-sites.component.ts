import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { Site, SiteDetail, UserAssignment } from '../../../Models/site.models';
import { SiteAssignmentService } from '../../../Services/site-assignment.service';
import { SiteService } from '../../../Services/site.service';
import { ActivatedRoute, Router } from '@angular/router';
import { APP_ROUTES } from '../../../route.constants';
import { SnackBarService } from '../../../Services/snack-bar.service';


@Component({
  selector: 'app-assign-sites',
  standalone: false,
  templateUrl: './assign-sites.component.html',
  styleUrl: './assign-sites.component.scss'
})
export class AssignSitesComponent  {
  public readonly appRoute = APP_ROUTES;
  
  site: Site | null = null;
  private currentSiteId: number | null = null;

  
  private allAssignedUsers: UserAssignment[] = [];
  private allAvailableUsers: UserAssignment[] = [];

  
  filteredAssignedUsers: UserAssignment[] = [];
  filteredAvailableUsers: UserAssignment[] = [];

  
  availableFilter = '';
  assignedFilter = '';

  
  selectedToAssign = new Set<string>();
  selectedToUnassign = new Set<string>();

  constructor(
    private siteService: SiteService,
    private assignmentService: SiteAssignmentService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
    
    // this.sites$ = this.siteService.getSites();
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.currentSiteId = +id; 
        this.loadSiteDetails(this.currentSiteId);
        this.loadAssignmentData(this.currentSiteId);
      } else {
        this.router.navigate([this.appRoute.SITE]);
      }
    });
  }
  loadSiteDetails(siteId: number): void {
    this.siteService.getSiteById(siteId).subscribe(siteData => this.site = siteData);
  }

  loadAssignmentData(siteId: number): void {
    this.assignmentService.getAssignments(siteId).subscribe(data => {
      this.allAssignedUsers = data.assignedUsers;
      this.allAvailableUsers = data.availableUsers;

      
      this.filteredAssignedUsers = [...this.allAssignedUsers];
      this.filteredAvailableUsers = [...this.allAvailableUsers];
    });
  }


  
  
 filterAvailable(): void {
    if (!this.availableFilter) {
      this.filteredAvailableUsers = [...this.allAvailableUsers];
    } else {
      const filter = this.availableFilter.toLowerCase();
      this.filteredAvailableUsers = this.allAvailableUsers.filter(user => 
        user.fullName.toLowerCase().includes(filter) ||
        user.role.toLowerCase().includes(filter) 
      );
    }
  }

  filterAssigned(): void {
    if (!this.assignedFilter) {
      this.filteredAssignedUsers = [...this.allAssignedUsers];
    } else {
      const filter = this.assignedFilter.toLowerCase();
      this.filteredAssignedUsers = this.allAssignedUsers.filter(user => 
        user.fullName.toLowerCase().includes(filter) ||
        user.role.toLowerCase().includes(filter)
      );
    }
  }
  
  // --- Selection Logic ---
  toggleSelection(id: string, list: 'available' | 'assigned'): void {
    const selectionSet = list === 'available' ? this.selectedToAssign : this.selectedToUnassign;
    if (selectionSet.has(id)) {
      selectionSet.delete(id);
    } else {
      selectionSet.add(id);
    }
  }

  isSelected(id: string, list: 'available' | 'assigned'): boolean {
    const selectionSet = list === 'available' ? this.selectedToAssign : this.selectedToUnassign;
    return selectionSet.has(id);
  }

  // --- Assignment Logic ---
  assign(): void {
    const toMove = this.allAvailableUsers.filter(u => this.selectedToAssign.has(u.id));
    this.allAssignedUsers = [...this.allAssignedUsers, ...toMove].sort((a,b) => a.fullName.localeCompare(b.fullName));
    this.allAvailableUsers = this.allAvailableUsers.filter(u => !this.selectedToAssign.has(u.id));
    this.selectedToAssign.clear();
    

    this.filterAvailable();
    this.filterAssigned();
  }

  unassign(): void {
    const toMove = this.allAssignedUsers.filter(u => this.selectedToUnassign.has(u.id));
    this.allAvailableUsers = [...this.allAvailableUsers, ...toMove].sort((a,b) => a.fullName.localeCompare(b.fullName));
    this.allAssignedUsers = this.allAssignedUsers.filter(u => !this.selectedToUnassign.has(u.id));
    this.selectedToUnassign.clear();
    

    this.filterAvailable();
    this.filterAssigned();
  }

  onSaveChanges(): void {
    if (!this.currentSiteId) return;
    const assignedIds = this.allAssignedUsers.map(u => u.id);
    this.assignmentService.updateAssignments(this.currentSiteId, assignedIds).subscribe({
      next: () => {
        this.snackBar.showSuccess('Assignments saved successfully!');
        this.router.navigate([this.appRoute.SITE]);
      },
      error: (err) => this.snackBar.showError(`Error: ${err.error.message || err.error}`)
    });
  }


  
}
