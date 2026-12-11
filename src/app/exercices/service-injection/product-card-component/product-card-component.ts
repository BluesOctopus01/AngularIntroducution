import { Component, input, output } from '@angular/core';
import { ProductCard } from '../../../interface/product-card';

@Component({
  imports: [],
  selector: 'app-product-card-component',
  styleUrl: './product-card-component.css',
  templateUrl: './product-card-component.html',
})
export class ProductCardComponent {
  readonly product = input.required<ProductCard>();

  readonly productSelected = output<number>();
}
