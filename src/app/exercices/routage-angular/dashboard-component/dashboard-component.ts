import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-dashboard-component',
  styleUrl: './dashboard-component.css',
  templateUrl: './dashboard-component.html',
})
export class DashboardComponent {
  router: Router = inject(Router);
  Profil() {
    this.router.navigate(['/exercices/routage-angular/dashboard/profile']);
  }
}
