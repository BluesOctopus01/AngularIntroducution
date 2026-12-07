import { Component } from '@angular/core';
import { Exercices } from '../../exercices/catalogue/exercices';

@Component({
  imports: [Exercices],
  selector: 'app-accueil',
  styleUrl: './accueil.css',
  templateUrl: './accueil.html',
})
export class Accueil {}
