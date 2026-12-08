import { Pipe, PipeTransform } from '@angular/core';
import { IproductsArr } from '../model/interface';

@Pipe({
  name: 'filterPipe'
})
export class FilterPipePipe implements PipeTransform {

  transform(productArr: IproductsArr[], searchPorduct: string, searchCategory: string): IproductsArr[] {
    if(!productArr){
      return []
    }else{
      return productArr.filter(prod =>{
        return prod.name.toLowerCase().includes((searchPorduct||'').toLowerCase()) && prod.category.toLowerCase().includes(searchCategory|| ''.toLowerCase())
      })
    }
  }

}
