import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Enumclasse, Personnage } from './personnage';
@Component({
  imports: [FormsModule],
  selector: 'app-character-creator',
  styleUrl: './character-creator.css',
  templateUrl: './character-creator.html',
})
export class CharacterCreator {
  protected puissance: number = 0;
  protected readonly Enumclasse = Enumclasse;
  protected message = '';
  personnage: Personnage = new Personnage('', Enumclasse.None, 1, 1, 1);

  CreerPersonnage(): void {
    this.personnage.DeterminerStatClass();
    this.ActualiserPuissance();
  }
  Tricher(): void {
    if (this.puissance !== 0) {
      this.ActualiserPuissance();
    }
  }
  ActualiserPuissance(): void {
    this.puissance = this.personnage.CalculerPuissance();
    this.message = `Votre personnage est créé et a une puissance de ${this.puissance} unités !!!`;
  }
  Desactiver(): boolean {
    return (
      this.personnage.classe === Enumclasse.None ||
      this.personnage.nom.trim() === '' ||
      this.personnage.niveau < 1 ||
      this.personnage.niveau > 100 ||
      this.puissance !== 0
    );
  }
  ResetForm(): void {
    this.personnage = new Personnage('', Enumclasse.None, 1, 1, 1);
    this.message = '';
    this.puissance = 0;
  }
}
