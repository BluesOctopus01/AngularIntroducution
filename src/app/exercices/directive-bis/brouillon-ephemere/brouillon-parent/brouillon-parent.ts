import { Component, signal } from '@angular/core';
import { Brouillon } from '../brouillon/brouillon';

@Component({
  imports: [Brouillon],
  selector: 'app-brouillon-parent',
  styleUrl: './brouillon-parent.css',
  templateUrl: './brouillon-parent.html',
})
export class BrouillonParent {
  estOuvert = (signal<boolean>)(false);

  changerEtat() {
    this.estOuvert.update((valeur) => !valeur);
  }
}
