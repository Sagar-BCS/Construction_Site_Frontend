import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BehaviorSubject, combineLatest, map, Observable, startWith, tap } from 'rxjs';
import { Site, SiteDetail } from '../../../Models/site.models';
import { UserDetail } from '../../../Models/userManagement.models';
import { MemberManagementService } from '../../../Services/user-management.service';
import { SiteService } from '../../../Services/site.service';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { TokenService } from '../../../Services/token.service';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent {
  private usersMasterList$ = new BehaviorSubject<UserDetail[]>([]);
  sites$!: Observable<SiteDetail[]>;
  filteredUsers$!: Observable<UserDetail[]>;
  private userId: string;
  userRole: string;

  roles: string[] = ['Admin', 'Manager', 'Supervisor', 'Employee'];
  restrictedRole: string[] = [];
  filterForm: FormGroup;
  isLoading = true;

  constructor(
    private userService: MemberManagementService,
    private siteService: SiteService,
    private fb: FormBuilder,
    private snackBar: SnackBarService,
    private tokenService: TokenService
  ) {
    this.userId = tokenService.getUserId()!;
    this.userRole = tokenService.getUserRole()!;

    this.filterForm = this.fb.group({
      siteId: [null], 
      role: [null],
      search: ['']
    });
  }

  ngOnInit(): void {
    this.setAssignableRoles();
    this.sites$ = this.siteService.getSites();
    this.loadUsers();
    this.forFiltering();
  }
  setAssignableRoles(): void {
    if (this.userRole === 'SuperAdmin') {
      this.restrictedRole = ['Admin', 'Manager', 'Supervisor', 'Employee'];
    } else if (this.userRole === 'Admin') {
      this.restrictedRole = ['Manager', 'Supervisor', 'Employee'];
    } else {
      this.restrictedRole = []; 
    }
  }
  loadUsers(): void {
    this.isLoading = true;
    this.userService.getAllUsers().pipe(
      tap(() => this.isLoading = false)
    ).subscribe({
      next: users => {
        // console.log(users);
        
        this.usersMasterList$.next(users)
      },
      error: err => {
        this.snackBar.showError("Failed to load users", err);
        this.isLoading = false;
      }
    });
  }

  forFiltering(): void {
    this.filteredUsers$ = combineLatest([
      this.usersMasterList$,
      this.filterForm.valueChanges.pipe(startWith({ siteId: null, role: null,search: '' }))
    ]).pipe(
      map(([users, filters]) => {
        if (!users)
          return [];

        const searchTerm = filters.search?.trim().toLowerCase() || '';
        // console.log(filters);
        
        
        return users.filter(user => {
          
          const siteFilter = !filters.siteId || user.siteIds.includes(filters.siteId);
          
          const roleFilter = !filters.role || user.role === filters.role;

          const searchMatch = searchTerm === '' ||
            // user.firstName.toLowerCase().includes(searchTerm) ||
            user.fullName.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm);


          return siteFilter && roleFilter && searchMatch;
        });
      })
    );
  }
  resetFilters(): void {
    this.filterForm.reset({ siteId: null, role: null, search: '' });
  }
}
