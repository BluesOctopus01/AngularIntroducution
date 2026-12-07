import { Component, inject } from '@angular/core';
import { ProductService } from '../../../services/product-service/product-service';

@Component({
  imports: [],
  selector: 'app-ex1-service-injection',
  styleUrl: './ex1-service-injection.css',
  templateUrl: './ex1-service-injection.html',
})
export class Ex1ServiceInjection {
  readonly productService = inject(ProductService);
}
