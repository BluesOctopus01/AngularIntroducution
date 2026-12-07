import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-brouillon',
  styleUrl: './brouillon.css',
  templateUrl: './brouillon.html',
})
export class Brouillon implements AfterViewInit, OnDestroy {
  texte = '';
  ngAfterViewInit(): void {
    console.log('ouvert');
  }
  ngOnDestroy(): void {
    console.log('fermer');
  }
}
