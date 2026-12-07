import { Component } from '@angular/core';
import { Produit } from './produit';

@Component({
  imports: [],
  selector: 'app-product-car',
  styleUrl: './product-car.css',
  templateUrl: './product-car.html',
})
export class ProductCar {
  produit: Produit = new Produit(
    'Voiture rouge',
    9.99,
    10,
    'Voiture de sport rouge',
    'https://images.unsplash.com/photo-1630332661797-9abe164a7141?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  );
  quantite: number = 1;
  panier: number = 0;
  message: string = '';

  Rajouter(): void {
    if (this.quantite < this.produit.stock) {
      this.quantite++;
    }
  }
  Enlever(): void {
    if (this.quantite > 1) {
      this.quantite--;
    }
  }
  AjouterPanier(): void {
    this.produit.RetirerStock(this.quantite);
    this.panier += this.quantite;
    this.message = `Vous avez ajouté ${this.quantite} article(s) dans votre panier`;
    this.quantite = 1;
  }
  ViderPanier(): void {
    this.produit.RajouterStock(this.panier);
    this.panier = 0;
    this.message = '';
  }
}
