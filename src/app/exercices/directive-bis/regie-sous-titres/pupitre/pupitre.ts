import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-pupitre',
  styleUrl: './pupitre.css',
  templateUrl: './pupitre.html',
})
export class Pupitre {
  sousTitre = model<string>('');
}
