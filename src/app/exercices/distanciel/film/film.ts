import { Component } from '@angular/core';
import { CLIENTS, FILMS } from './data/cinema-data';
import { IClient } from './models/client';
import { Reservation } from './models/reservation';
import { ReservationVip } from './models/reservation-vip';
import { IFilm } from './models/film';

@Component({
  imports: [],
  selector: 'app-film',
  styleUrl: './film.css',
  templateUrl: './film.html',
})
export class Film {
  readonly films: IFilm[] = FILMS;
  readonly clients: IClient[] = CLIENTS;

  PeutVoirfilm(client: IClient, film: IFilm) {
    return client.age >= film.ageMin;
  }
  readonly reservations: Reservation[] = [
    new Reservation(this.clients[0], this.films[0], 2, 12),
    new ReservationVip(this.clients[1], this.films[2], 1, 15),
    new Reservation(this.clients[2], this.films[1], 2, 8),
  ];
}
