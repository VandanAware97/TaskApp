import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
products:Product[]=[
  {id:1,name:'laptop',price:70000},
  {id:2,name:'mobile',price:5000},
  {id:3,name:'tablet',price:45000}
]

constructor(private router:Router){}

viewDetails(p:any){
  alert("inside View Details")
  this.router.navigate(['product-details'],{queryParams:{id:p.id,name:p.name,price:p.price}})
};
}
