import { Component, inject, Input } from '@angular/core';
import { MenuItem } from '../../Models/menu.models';
import { SnackBarService } from '../../Services/snack-bar.service';
import { Router } from '@angular/router';
import { AuthService } from '../../Services/auth.service';
import { TokenService } from '../../Services/token.service';
import { APP_ROUTES } from '../../route.constants';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  public readonly appRoute = APP_ROUTES;
  @Input() items: MenuItem[] = [];
  loading: boolean = false;


  snackBar = inject(SnackBarService);
  router = inject(Router);
  authService = inject(AuthService);
  tokenService = inject(TokenService);


  logOut() {
    this.snackBar.showSuccess('Logout Successfully')
    this.authService.logOut();
    this.router.navigateByUrl(this.appRoute.LOGIN);
  }
}
