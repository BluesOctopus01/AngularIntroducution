import { httpResource } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductResponse } from '../../exercices/interface/product-response';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly apiUrl = 'https://dummyjson.com/products';

  readonly products = httpResource<ProductResponse>(() => this.apiUrl);
}
