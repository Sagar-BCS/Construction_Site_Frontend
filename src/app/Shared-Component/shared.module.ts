import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbTypeaheadModule } from '@ng-bootstrap/ng-bootstrap';


import { SubcategorySelectorComponent } from './subcategory-selector/subcategory-selector.component';

@NgModule({
  declarations: [
    SubcategorySelectorComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgbTypeaheadModule
  ],
  exports: [
    SubcategorySelectorComponent
  ]
})
export class SharedModule { }