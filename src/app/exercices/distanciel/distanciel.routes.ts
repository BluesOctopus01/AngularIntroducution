import { Routes } from '@angular/router';
import { Film } from './film/film';
import { ProductCar } from './product-car/product-car';
import { CharacterCreator } from './character-creator/character-creator';

export const distancielRoutes: Routes = [
  { path: 'film', component: Film, title: 'Réservation de cinéma' },
  { path: 'e-commerce', component: ProductCar, title: 'Panier e-commerce' },
  { path: 'character-creator', component: CharacterCreator, title: 'Créateur de personnage' },
];
