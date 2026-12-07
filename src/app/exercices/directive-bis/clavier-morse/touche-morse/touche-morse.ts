import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-touche-morse',
  styleUrl: './touche-morse.css',
  templateUrl: './touche-morse.html',
})
export class ToucheMorse {
  symbol_recu = input<string>('.');
  symbol_renvoyer = output<string>();
}
