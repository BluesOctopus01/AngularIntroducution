import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service/auth-service';

@Component({
  imports: [],
  selector: 'app-auth',
  styleUrl: './auth.css',
  templateUrl: './auth.html',
})
export class Auth {
  private readonly authService = inject(AuthService);
  readonly connected = this.authService.loggedIn;

  ReverseValue(): void {
    this.connected.update((connected) => !connected);
  }
}
