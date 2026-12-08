import { httpResource } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { ProductResponse } from '../../interface/product-response';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly apiUrl = 'https://dummyjson.com/products';
  readonly products = httpResource<ProductResponse>(() => this.apiUrl);
}
