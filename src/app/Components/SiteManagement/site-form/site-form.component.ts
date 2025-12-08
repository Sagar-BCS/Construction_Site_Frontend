import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { UserDetail } from '../../../Models/userManagement.models';
import { SiteService } from '../../../Services/site.service';
import { APP_ROUTES } from '../../../route.constants';

@Component({
  selector: 'app-site-form',
  standalone: false,
  templateUrl: './site-form.component.html',
  styleUrl: './site-form.component.scss'
})
export class SiteFormComponent {

  public readonly appRoute = APP_ROUTES;

  siteForm: FormGroup;
  isEditMode = false;
  private currentSiteId: number | null = null;
  
  supervisors$!: Observable<UserDetail[]>;

  constructor(
    private fb: FormBuilder,
    private siteService: SiteService,
    private route: ActivatedRoute, 
    private router: Router 
  ) {
    this.siteForm = this.fb.group({
      siteName: ['', Validators.required],
      location: ['', Validators.required],
      googleMapsUrl: [''],
      supervisorID: [null],
      description: ['']
    });
  }

  ngOnInit(): void {
    

    // Check the route for an 'id' parameter
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        
        this.isEditMode = true;
        this.currentSiteId = +id; 
        this.loadSiteData(this.currentSiteId);
      } else {
        this.isEditMode = false;
      }
    });
  }

  

  loadSiteData(id: number): void {
    this.siteService.getSiteById(id).subscribe(site => {
      console.log(site);
      
      this.siteForm.patchValue(site);
    });
  }

  onSubmit(): void {
    if (this.siteForm.invalid) {
      this.siteForm.markAllAsTouched();
      return;
    }

    const action$ = this.isEditMode
      ? this.siteService.updateSite(this.currentSiteId!, this.siteForm.value)
      : this.siteService.createSite(this.siteForm.value);

    action$.subscribe(() => {
      this.router.navigate([this.appRoute.VIEW_SITES]);
    });
  }
}
