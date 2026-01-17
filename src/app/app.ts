import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CourseList } from './course-list/course-list';
import { ProductList } from './product-list/product-list';
import { ProductDetails } from './product-details/product-details';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CourseList,ProductList,ProductDetails,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TaskApp');
}
