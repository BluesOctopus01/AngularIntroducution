import { Routes } from '@angular/router';
import { Ex1ServiceInjection } from './ex1-service-injection/ex1-service-injection';
import { AddProductComponent } from './add-product-component/add-product-component';
export const serviceInjection: Routes = [
  {
    path: 'service-injection',
    children: [
      { path: 'ex1-service-injection', component: Ex1ServiceInjection },
      { path: 'add-product-component', component: AddProductComponent },
    ],
  },
];
