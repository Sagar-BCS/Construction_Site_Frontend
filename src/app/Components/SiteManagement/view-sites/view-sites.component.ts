import { Component, Inject } from '@angular/core';
import { BehaviorSubject, Observable, take, tap } from 'rxjs';
import { SiteService } from '../../../Services/site.service';
import { SiteDetail } from '../../../Models/site.models';
import { APP_ROUTES } from '../../../route.constants';
import { SnackBarService } from '../../../Services/snack-bar.service';

@Component({
  selector: 'app-view-sites',
  standalone: false,
  templateUrl: './view-sites.component.html',
  styleUrl: './view-sites.component.scss'
})
export class ViewSitesComponent {
  public readonly appRoute = APP_ROUTES;
  snackBar= Inject(SnackBarService);

  private sitesSubject = new BehaviorSubject<SiteDetail[]>([]);
  sites$!: Observable<SiteDetail[]> ;

  constructor(private siteService: SiteService) { }

  ngOnInit(): void {
    this.loadSites();
  }

  loadSites(): void {
    this.sites$ = this.siteService.getSites();

  }

  // onDelete(siteId: number): void {
  //   if (confirm('Are you sure you want to delete this site? This action cannot be undone.')) {
  //     this.siteService.deleteSite(siteId).subscribe(() => {
  //       this.loadSites();
  //     });
  //   }
  // }
  // onToggleStatus(site: SiteDetail): void {
  //   const action = site.isActive ? 'disable' : 'enable';
  //   const confirmation = confirm(`Are you sure you want to ${action} the site "${site.siteName}"?`);
    
  //   if (confirmation) {
  //     this.siteService.toggleSiteStatus(site.siteID).subscribe(() => {
  //       this.loadSites();
  //     });
  //   }
  // }
}
