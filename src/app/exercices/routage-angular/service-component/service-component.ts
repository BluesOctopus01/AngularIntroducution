import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-service-component',
  styleUrl: './service-component.css',
  templateUrl: './service-component.html',
})
export class ServiceComponent {
  services: string[] = ['service 1', 'service 2', 'service 3'];
}
