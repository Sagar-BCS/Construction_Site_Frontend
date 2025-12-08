import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterSubcategories',
  standalone: false
})
export class FilterSubcategoriesPipe implements PipeTransform {

  transform(items: any[] | null, searchText: string): any[] {
    if (!items) {
      return [];
    }
    if (!searchText) {
      return items;
    }
    searchText = searchText.toLowerCase();
    return items.filter(it => {
      return it.subcategoryName.toLowerCase().includes(searchText);
    });
  }

}
