import { Component, EventEmitter, Output } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { UserAssignableSite } from '../../../Models/site.models';
import { SiteService } from '../../../Services/site.service';

@Component({
  selector: 'app-site-selector',
  standalone: false,
  templateUrl: './site-selector.component.html',
  styleUrl: './site-selector.component.scss'
})
export class SiteSelectorComponent {
  @Output() siteSelected = new EventEmitter<number | null>();

  sites$!: Observable<UserAssignableSite[]>;
  isLoadingSites = true;
  selectedSiteId: number | null = null;

  constructor(private siteService: SiteService) {}

  ngOnInit(): void {
    this.sites$ = this.siteService.getAssignableSites().pipe(
      tap(sites => {
        this.isLoadingSites = false;
        if (sites.length === 1) {
          this.selectedSiteId = sites[0].siteID;
          this.onSiteChange(); 
        }
      })
    );
  }

  onSiteChange(): void {
    this.siteSelected.emit(this.selectedSiteId);
  }
}
