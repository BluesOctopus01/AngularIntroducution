import { Component, signal } from '@angular/core';
import {RouterOutlet } from '@angular/router';
import { Footer } from './shared/footer/footer';
import { Auth } from './shared/auth/auth';

@Component({
  imports: [RouterOutlet, Footer, Auth],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('test-angular');
}
