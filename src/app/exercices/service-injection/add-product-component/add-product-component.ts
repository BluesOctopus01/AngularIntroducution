import { Component, inject, signal } from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  min,
  minLength,
  required,
  schema,
} from '@angular/forms/signals';
import { ProductComponentService } from '../../../services/product-component-service/product-component-service';

@Component({
  imports: [FormField, FormRoot],
  selector: 'app-add-product-component',
  styleUrl: './add-product-component.css',
  templateUrl: './add-product-component.html',
})
export class AddProductComponent {
  private readonly productService = inject(ProductComponentService);
  protected readonly produitAjoute = signal(false);

  model = signal({
    title: '',
    price: 0,
    description: '',
  });
  productForm = form(
    this.model,
    (schema) => {
      required(schema.title, { message: 'Le titre est obligatoire.' });
      minLength(schema.title, 3, { message: 'Le titre doit contenir au moins 3 caractères.' });

      required(schema.price, { message: 'Le prix est obligatoire.' });
      min(schema.price, 0.01, { message: 'Le prix doit être d’au moins 0,01 €.' });

      required(schema.description, { message: 'La description est obligatoire.' });
      minLength(schema.description, 10, {
        message: 'La description doit contenir au moins 10 caractères.',
      });
    },
    {
      submission: {
        action: async () => {
          this.produitAjoute.set(false);
          await this.productService.addProduct(this.model());

          this.productForm().reset({
            title: '',
            price: 0,
            description: '',
          });

          this.produitAjoute.set(true);
        },
      },
    },
  );
}
