import { Component, OnInit } from '@angular/core';
import { IproductsArr } from '../model/interface';
import { products } from '../const/productsArr';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {
  prodArr : IproductsArr[] = products

  searchPorduct : string = ''
  selectCategory : string = ''
  constructor() { }

  ngOnInit(): void {
  }

}
