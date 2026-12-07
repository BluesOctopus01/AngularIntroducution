import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
  loggedIn = signal(false);
}
