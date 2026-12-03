import { Component, OnInit, inject, TemplateRef } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '../../Services/auth.service';
import { SnackBarService } from '../../Services/snack-bar.service';
import { APP_ROUTES } from '../../route.constants';
import { environment } from '../../../environments/environment';

/** Local storage key used by the "Remember me" checkbox. */
const REMEMBERED_EMAIL_KEY = 'rememberedEmail';

type LoginField = 'email' | 'password';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  public readonly appRoute = APP_ROUTES;

  // =========================================================================
  // [DEV ONLY: DEMO LOGIN - REMOVE BEFORE PRODUCTION]
  // Automatically false in production builds (via environment.production).
  // Delete this property & fillDemoCredentials() method when cleaning up for live.
  // =========================================================================
  readonly showDemoAccounts = !environment.production;

  isLoading = false;
  showPassword = false;
  submitted = false;

  public snackBar = inject(SnackBarService);
  private loginAuth = inject(AuthService);
  private router = inject(Router);
  private modalService = inject(NgbModal);

  constructor() {
    if (this.loginAuth.isLoggedIn()) {
      this.router.navigateByUrl(this.appRoute.HOME);
    }
  }

  ngOnInit(): void {
    if (this.loginAuth.isLoggedIn()) {
      this.router.navigateByUrl(this.appRoute.HOME);
      return;
    }

    const rememberedEmail = localStorage.getItem(REMEMBERED_EMAIL_KEY);
    if (rememberedEmail) {
      this.loginForm.patchValue({ email: rememberedEmail, rememberMe: true });
    }
  }

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      Validators.maxLength(20),
    ]),
    rememberMe: new FormControl(false),
  });

  get formControls() {
    return this.loginForm.controls;
  }

  isFieldInvalid(field: LoginField): boolean {
    const control = this.formControls[field];
    return !!control.invalid && (control.touched || this.submitted);
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  openProjectModal(content: TemplateRef<any>): void {
    this.modalService.open(content, { centered: true, size: 'lg' });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.loginForm.invalid || this.isLoading) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    const { email, password, rememberMe } = this.loginForm.value;

    this.loginAuth.loginUser([email!, password!]).subscribe({
      next: (response) => {
        this.isLoading = false;

        let message = '';
        try {
          message = JSON.parse(response)?.message ?? '';
        } catch {
          message = '';
        }

        switch (message) {
          case 'Success':
            this.persistRememberedEmail(!!rememberMe);
            this.snackBar.showSuccess('Login Successful');
            this.router.navigateByUrl(this.appRoute.HOME);
            break;

          case 'Failed':
          case 'Password Error':
            this.snackBar.showError('Password or Email Wrong');
            break;

          default:
            this.snackBar.showError('Login Failed');
            break;
        }
      },
      error: (err) => {
        this.isLoading = false;

        if (err?.name === 'HttpErrorResponse') {
          this.snackBar.showError('Failed to connect to Server');
        } else {
          this.snackBar.showError('Login Failed');
        }
      },
    });
  }

  private persistRememberedEmail(remember: boolean): void {
    if (remember) {
      localStorage.setItem(REMEMBERED_EMAIL_KEY, this.loginForm.value.email ?? '');
    } else {
      localStorage.removeItem(REMEMBERED_EMAIL_KEY);
    }
  }

  // =========================================================================
  // [DEV ONLY: DEMO LOGIN - REMOVE BEFORE PRODUCTION]
  // =========================================================================
  fillDemoCredentials(role: 'admin' | 'employee' | 'supervisor' | 'manager'): void {
    const credentials = {
      admin: { email: 'admin@gmail.com', password: '12341234' },
      employee: { email: 'emp@gmail.com', password: '12341234' },
      supervisor: { email: 'sup@gmail.com', password: '12341234' },
      manager: { email: 'manager@gmail.com', password: '11111111' },
    };
    const cred = credentials[role];
    this.loginForm.patchValue({
      email: cred.email,
      password: cred.password,
      rememberMe: true,
    });
  }
  // =========================================================================
  // [END DEV ONLY: DEMO LOGIN]
  // =========================================================================
}
