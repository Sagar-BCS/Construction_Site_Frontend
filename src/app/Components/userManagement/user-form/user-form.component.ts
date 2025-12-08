import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap, of } from 'rxjs';
import { SnackBarService } from '../../../Services/snack-bar.service';
import { TokenService } from '../../../Services/token.service';
import { MemberManagementService } from '../../../Services/user-management.service';
import { APP_ROUTES } from '../../../route.constants';

@Component({
  selector: 'app-user-form',
  standalone: false,
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent {

  public readonly appRoute = APP_ROUTES;

  userForm: FormGroup;
  isEditMode = false;
  isLoading = false;
  isSubmitting = false;
  userId: string | null = null;

  selectedUserPhoto: File | null = null;
  selectedAdharPhoto: File | null = null;

  userPhotoPreview: string | ArrayBuffer | null = null;
  adharPhotoPreview: string | ArrayBuffer | null = null;

  genders = ['Male', 'Female', 'Other'];
  bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  statuses = ['Active', 'Inactive', 'On Leave'];
  roles: string[] = []; 

  

  
  

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private userService: MemberManagementService, 
    private snackBar: SnackBarService,
    private tokenService: TokenService
  ) {
    this.userForm = this.fb.group({
      id: [''],
      fullName: ['', Validators.required],
      gender: [null , Validators.required],
      contactNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10,12}$')]],
      emergencyContact: [null, Validators.pattern('^[0-9]{10,12}$')],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required],
      dob: [null , Validators.required],
      address: [null , Validators.required],
      joiningDate: [null , Validators.required],
      aadharNumber: [null, [Validators.pattern('^[0-9]{12}$')]],
      panNumber: [null, [Validators.pattern('[A-Z]{5}[0-9]{4}[A-Z]{1}')]],
      bloodGroup: [null],
      licenseNumber: [null],
      licenseValidity: [null],
      drivingExperience: [null, [Validators.min(0)]],
      remarks: [null],
      status: ['Active', Validators.required]
    });
  }

  ngOnInit(): void {
    this.setAssignableRoles(); 

    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          this.isEditMode = true;
          this.isLoading = true;
          this.userId = id;
          return this.userService.getUserById(id); 
        }
        return of(null);
      })
    ).subscribe(user => {
      this.isLoading = false;
      if (user) {
        this.userForm.patchValue(user);
      }
    });
  }
  onFileSelected(event: any, fileType: 'userPhoto' | 'adharPhoto'): void {
    const file = event.target.files[0];
    if (!file) return;

    if (fileType === 'userPhoto') {
      this.selectedUserPhoto = file;
      this.photoPreview(file, 'userPhoto');
    } else if (fileType === 'adharPhoto') {
      this.selectedAdharPhoto = file;
      this.photoPreview(file, 'adharPhoto');
    }
  }
  private photoPreview(file: File, fileType: 'userPhoto' | 'adharPhoto') {
    const reader = new FileReader();
    reader.onload = () => {
      if (fileType === 'userPhoto') {
        this.userPhotoPreview = reader.result;
      } else {
        this.adharPhotoPreview = reader.result;
      }
    };
    reader.readAsDataURL(file);
  }
  setAssignableRoles(): void {
    const userRole = this.tokenService.getUserRole()!;
    if (userRole === 'SuperAdmin') this.roles = ['Admin', 'Manager', 'Supervisor', 'Employee'];
    else if (userRole === 'Admin') this.roles = ['Manager', 'Supervisor', 'Employee'];
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      this.snackBar.showError("Please fill all required fields correctly.");
      return;
    }
    this.isSubmitting = true;
    const formData = new FormData();


    Object.keys(this.userForm.controls).forEach(key => {
      const value = this.userForm.get(key)?.value;
      if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

     if (this.selectedUserPhoto) {
      formData.append('userPhoto', this.selectedUserPhoto, this.selectedUserPhoto.name);
    }
    if (this.selectedAdharPhoto) {
      formData.append('adharPhoto', this.selectedAdharPhoto, this.selectedAdharPhoto.name);
    }

    const action$ = this.isEditMode
      ? this.userService.updateUser(this.userId!, formData)
      : this.userService.createUser(formData);

    action$.subscribe({
      next: () => {
        this.isSubmitting = false;
        this.snackBar.showSuccess(`User ${this.isEditMode ? 'updated' : 'created'} successfully!`);
        this.router.navigate([this.appRoute.USER_MANAGER]);
      },
      error: err => {
        this.isSubmitting = false;
        console.error(err);
        // this.snackBar.showError("An error occurred.", err);
      }
    });
  }
}
