import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-component',
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})
export class HomeComponent {
  private readonly router = inject(Router);
  private readonly cheminExercice = '/exercices/routage-angular/redirections';

  naviguerVersRouteParDefaut(): void {
    this.router.navigate([this.cheminExercice]);
  }

  naviguerVersHome(): void {
    this.router.navigate([this.cheminExercice, 'home']);
  }

  naviguerVersRouteInexistante(): void {
    this.router.navigate([this.cheminExercice, 'inconnue']);
  }
}
