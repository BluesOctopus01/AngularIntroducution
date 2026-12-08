import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { CreateProduct } from '../../interface/product-model';
import { Product } from '../../interface/product';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductComponentService {
  private readonly http = inject(HttpClient);

  addProduct(product: CreateProduct) {
    return firstValueFrom(this.http.post<Product>('https://dummyjson.com/products/add', product));
  }
}
