import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit{
id!:number;
name!:string;
price!:number;

constructor(private route:ActivatedRoute){}

ngOnInit(){
  this.route.queryParams.subscribe(params=>{
    this.id=params['id'];
    this.name=params['name'];
    this.price=params['price'];
  })
}
}
