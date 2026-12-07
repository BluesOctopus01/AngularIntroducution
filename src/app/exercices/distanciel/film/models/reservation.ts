import { IClient } from './client';
import { IFilm } from './film';
import { reduction10 } from './reduction';

export class Reservation {
  public constructor(
    private readonly client: IClient,
    private readonly film: IFilm,
    private readonly nombrePlaces: number,
    private readonly prixUnitaire: number,
  ) {}

  CalculerTotal(): number {
    return this.prixUnitaire * this.nombrePlaces;
  }
  CalculerTotal10(): number{
    return reduction10(this.CalculerTotal());
  }
  
  getClient(): string {
    return this.client.nom;
  }

  getMovie(): string {
    return this.film.titre;
  }
}
