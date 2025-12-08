import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MenuService } from '../../Services/menu.service';
import { MenuItem } from '../../Models/menu.models';
import { SnackBarService } from '../../Services/snack-bar.service';
import { TokenService } from '../../Services/token.service';
import { AuthService } from '../../Services/auth.service';
import { APP_ROUTES } from '../../route.constants';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  public readonly appRoute = APP_ROUTES;
  
  router = inject(Router);
  menuService = inject(MenuService);
  snackBar = inject(SnackBarService);
  authService = inject(AuthService);
  tokenService = inject(TokenService);


  it = new Array(15);
  username: string | null = '';
  role: string | null = '';
  menuItems: MenuItem[] = [];


  constructor() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigateByUrl(this.appRoute.LOGIN);
      this.snackBar.showError('Session Expired. Please Login Again.');
    }
    this.username = this.tokenService.getUserFirstName();
  }


  isHomeRoute(): boolean {
    return this.router.url === this.appRoute.HOME;
  }
  ngOnInit() {
    this.menuService.getMenuItems().subscribe((items) => {
      this.menuItems = items;
    });

  }
  ngOnDestroy(): void { }
  logOut() {
    this.snackBar.showSuccess('Logout Successfully')
    this.authService.logOut();
    this.router.navigateByUrl(this.appRoute.LOGIN);
  }
}
