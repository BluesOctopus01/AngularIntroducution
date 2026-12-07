import { Component, computed, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-balance-cuisine',
  styleUrl: './balance-cuisine.css',
  templateUrl: './balance-cuisine.html',
})
export class BalanceCuisine {
  masse_brut = signal(0);
  tare = signal(0);
  masse_nette = computed(() => this.masse_brut() - this.tare());

  PoserBol() {
    this.masse_brut.set(180);
  }

  PoserBolRempli() {
    this.masse_brut.set(430);
  }

  Tarer() {
    this.tare.set(this.masse_brut());
  }
}
