import { Component, forwardRef } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NG_VALIDATORS, NG_VALUE_ACCESSOR, ValidationErrors } from '@angular/forms';
import { OperatorFunction, Observable, debounceTime, distinctUntilChanged, tap, switchMap, map } from 'rxjs';
import { Subcategory } from '../../Models/worker.models';
import { WorkerService } from '../../Services/worker.service';

@Component({
  selector: 'app-subcategory-selector',
  standalone: false,
  templateUrl: './subcategory-selector.component.html',
  styleUrl: './subcategory-selector.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SubcategorySelectorComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => SubcategorySelectorComponent),
      multi: true
    }
  ]
})
export class SubcategorySelectorComponent implements ControlValueAccessor {
  isLoading = false;
  model: Subcategory | string | null = null;


  private onChange = (value: number | string | null) => { };
  private onTouched = () => { };

  constructor(private workerService: WorkerService) { }


  search: OperatorFunction<string, readonly Subcategory[]> = (text$: Observable<string>) =>
    text$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      tap(() => this.isLoading = true),
      switchMap(term =>
        this.workerService.searchSubcategories(term).pipe(
          map(results => {
            const trimmedTerm = term.trim();
            const hasExactMatch = results.some(r => r.subcategoryName.toLowerCase() === trimmedTerm.toLowerCase());
            
            if (trimmedTerm && !hasExactMatch) {
              const addNewItem: Subcategory = { subcategoryId: -1, subcategoryName: trimmedTerm };
              return [addNewItem, ...results];
            }
            return results;
          })
        )
      ),
      tap(() => this.isLoading = false)
    );


  formatter = (item: Subcategory | string) => typeof item === 'string' ? item : item.subcategoryName;
  
  
  onSelect(event: { item: Subcategory }): void {
    this.onTouched();
    const selectedItem = event.item;

    if (selectedItem.subcategoryId === -1) {
      this.isLoading = true;
      this.workerService.findOrCreateSubcategory(selectedItem.subcategoryName).subscribe(newSubcategory => {
        this.model = newSubcategory;
        this.onChange(this.model.subcategoryName);
        this.isLoading = false;
      });
    } else {
      this.model = selectedItem;
      this.onChange(this.model.subcategoryName); 
    }
  }

  
  validate(control: AbstractControl): ValidationErrors | null {
    const value = this.model;
    if (typeof value === 'string' && value.trim().length > 0) {
      return { 'selectionError': { message: 'Please select an item from the list or create a new one.' } };
    }
    return null;
  }
  writeValue(value: number | string | null): void {
    if (typeof value === 'number') {
      this.workerService.getSubcategoryById(value).subscribe(subcategory => {
        this.model = subcategory;
      });
    } else if (typeof value === 'string') {
      this.model = value;
    } else {
      this.model = null;
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
}
