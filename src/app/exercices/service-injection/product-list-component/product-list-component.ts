import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductComponentService } from '../../../services/product-component-service/product-component-service';
import { ProductCard, ProductCardsResponse } from '../../../interface/product-card';

@Component({
  imports: [],
  selector: 'app-product-list-component',
  styleUrl: './product-list-component.css',
  templateUrl: './product-list-component.html',
})
export class ProductListComponent implements OnInit {
  ngOnInit(): void {
    this.chargerProduits();
  }

  readonly productService = inject(ProductComponentService);
  readonly productList = signal<ProductCard[]>([]);

  async chargerProduits(): Promise<void> {
    const products = await this.productService.getProducts();
    this.productList.set(products);
  }
}
