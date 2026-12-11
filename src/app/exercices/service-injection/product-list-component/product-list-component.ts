import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductComponentService } from '../../../services/product-component-service/product-component-service';
import { ProductCard } from '../../../interface/product-card';
import { ProductCardComponent } from '../product-card-component/product-card-component';

@Component({
  imports: [ProductCardComponent],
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
  readonly produitSelectionne = signal<ProductCard | null>(null);

  async chargerProduits(): Promise<void> {
    const products = await this.productService.getProducts();
    this.productList.set(products);
  }
  async selectionnerProduit(id: number): Promise<void> {
    const produit = await this.productService.getProduct(id);
    this.produitSelectionne.set(produit);
  }
}
