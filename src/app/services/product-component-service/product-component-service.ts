import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CreateProduct } from '../../interface/product-model';
import { Product } from '../../interface/product';
import { firstValueFrom } from 'rxjs';
import { Todo, Todos } from '../../interface/todos';
import { ProductCard, ProductCardsResponse } from '../../interface/product-card';

@Injectable({ providedIn: 'root' })
export class ProductComponentService {
  private readonly http = inject(HttpClient);

  addProduct(product: CreateProduct) {
    return firstValueFrom(this.http.post<Product>('https://dummyjson.com/products/add', product));
  }
  async getTodos(): Promise<Todo[]> {
    const response = await firstValueFrom(this.http.get<Todos>('https://dummyjson.com/todos'));
    return response.todos;
  }
  modifierEtatTodo(id: number, completed: boolean): Promise<Todo> {
    return firstValueFrom(
      this.http.patch<Todo>(`https://dummyjson.com/todos/${id}`, { completed }),
    );
  }
  async getProducts(): Promise<ProductCardsResponse> {
    const response = await firstValueFrom(
      this.http.get<{ products: ProductCardsResponse }>('https://dummyjson.com/products?limit=10'),
    );
    return response.products;
  }
  async getProduct(id: number): Promise<ProductCard> {
    const response = await firstValueFrom(
      this.http.get<ProductCard>(`https://dummyjson.com/products/${id}`),
    );
    return response;
  }
}
