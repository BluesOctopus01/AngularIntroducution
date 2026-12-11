import { Routes } from '@angular/router';
import { Ex1ServiceInjection } from './ex1-service-injection/ex1-service-injection';
import { AddProductComponent } from './add-product-component/add-product-component';
import { TodoListComponent } from './todo-list-component/todo-list-component';
import { ProductListComponent } from './product-list-component/product-list-component';
export const serviceInjection: Routes = [
  {
    path: 'service-injection',
    children: [
      { path: 'ex1-service-injection', component: Ex1ServiceInjection },
      { path: 'add-product-component', component: AddProductComponent },
      { path: 'to-do-list-component', component: TodoListComponent },
      { path: 'product-list-component', component: ProductListComponent },
    ],
  },
];
