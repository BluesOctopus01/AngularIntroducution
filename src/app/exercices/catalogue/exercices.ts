import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service/auth-service';

@Component({
  imports: [RouterLink],
  selector: 'app-exercices',
  styleUrl: './exercices.css',
  templateUrl: './exercices.html',
})
export class Exercices {
  protected readonly connected = inject(AuthService).loggedIn;
}
