import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-mot-mystere-enfant',
  styleUrl: './mot-mystere-enfant.css',
  templateUrl: './mot-mystere-enfant.html',
})
export class MotMystereEnfant {
  message = input.required<string>();
  indice = input.required<string>();
  propostion = '';
  essaiValide = false;
  trouver = false;
}
