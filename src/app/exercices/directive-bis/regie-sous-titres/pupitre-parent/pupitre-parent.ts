import { Component, signal } from '@angular/core';
import { Pupitre } from '../pupitre/pupitre';

@Component({
  imports: [Pupitre],
  selector: 'app-pupitre-parent',
  styleUrl: './pupitre-parent.css',
  templateUrl: './pupitre-parent.html',
})
export class PupitreParent {
  sousTitre = signal('Répétition');

  Silence() {
    this.sousTitre.set('');
  }
}
