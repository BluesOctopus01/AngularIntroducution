import { Routes } from '@angular/router';
import { Profil } from './profil/profil';
import { Compteur } from './compteur/compteur';
import { Salutation } from './salutation/salutation';

export const introductionAngularRoutes: Routes = [
  { path: 'profil', component: Profil, title: 'Profil' },
  { path: 'compteur', component: Compteur, title: 'Compteur' },
  { path: 'salutation', component: Salutation, title: 'Salutation' },
];
