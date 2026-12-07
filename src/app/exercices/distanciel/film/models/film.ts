import { GenreFilm } from './genre-film';

export interface IFilm {
  id: number;
  titre: string;
  durée: number;
  genre: GenreFilm;
  ageMin: number;
}
