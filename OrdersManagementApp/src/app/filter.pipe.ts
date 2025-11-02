import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  pure: false
})
export class FilterPipe implements PipeTransform {

  transform(items: any[], searchTerm: any, key:string): any[] {
    if(!items || !searchTerm){
      return items;
    }

    
    if(key === 'priceAtelier' || key === 'shopPrice'){
      searchTerm = Number(searchTerm);
      return items.filter(i => i[key] === searchTerm);
    }else{
      searchTerm = searchTerm.toLowerCase();
    }
    if(key === 'roles'){
      return items.filter(i=> i[key][0]?.toLowerCase().includes(searchTerm));
    }
    return items.filter(i => i[key]?.toLowerCase().includes(searchTerm));
  }

}
