import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../Services/auth.service';
import { SnackBarService } from '../../Services/snack-bar.service';
import { APP_ROUTES } from '../../route.constants';


@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  public readonly appRoute = APP_ROUTES;
  submitted = false;
  isUserValid = false;
  showPassword = false;


  private snackBar = inject(SnackBarService);
  private loginAuth = inject(AuthService);
  private router = inject(Router);

  constructor() {
    if (this.loginAuth.isLoggedIn()) {
      this.router.navigateByUrl(this.appRoute.HOME);
    }
  }
  
  ngOnInit() {
    if (this.loginAuth.isLoggedIn()) {
      this.router.navigateByUrl(this.appRoute.HOME);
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

  onSubmit() {
    this.loginAuth
      .loginUser([this.loginForm.value.email!, this.loginForm.value.password!])
      .subscribe({
        next: (response) => {
          // console.log(response);
          
          if (JSON.parse(response).message === 'Failed') {
            this.isUserValid = false;
            this.snackBar.showError('Passowrd or Email Wrong');
          }
          else if (JSON.parse(response).message === 'Password Error') {
            this.snackBar.showError('Passowrd or Email Wrong');
            this.isUserValid = false;
          } else if (JSON.parse(response).message == 'Success') {
            this.snackBar.showSuccess('Login Successful')
            this.isUserValid = true;
            this.router.navigateByUrl(this.appRoute.HOME);
          } else {
            this.isUserValid = false;
            this.snackBar.showError('Login Failed');
          }
        },
        error: (err) => {
          if (err.name == 'HttpErrorResponse') {
            console.log(err);
            this.snackBar.showError("Failed to connect to Server");

            // Test Mode
            // this.isUserValid = true;
            // localStorage.setItem('currentUser', "Test Mode");
            // localStorage.setItem('role', "Employee");
            // this.router.navigateByUrl('Home');
          }
          this.isUserValid = false;
        },
      });
  }
}
