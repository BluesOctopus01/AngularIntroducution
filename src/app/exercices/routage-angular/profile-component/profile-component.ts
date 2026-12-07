import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-profile-component',
  styleUrl: './profile-component.css',
  templateUrl: './profile-component.html',
})
export class ProfileComponent {
  router: Router = inject(Router);
  Dashboard(): void {
    this.router.navigate(['/exercices/routage-angular/dashboard']);
  }
}
