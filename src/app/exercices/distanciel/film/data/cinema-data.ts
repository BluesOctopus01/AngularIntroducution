import { IClient } from "../models/client";
import { IFilm } from "../models/film";
import { GenreFilm } from "../models/genre-film";

export const CLIENTS: IClient[] = [
  { id: 1, nom: 'Thomas', age: 28 },
  { id: 2, nom: 'Julia', age: 61 },
  { id: 3, nom: 'Maximilien', age: 8 },
];

export const FILMS: IFilm[] = [
  {
    id: 1,
    titre: 'Titanic',
    durée: 90,
    genre: GenreFilm.drama,
    ageMin: 12,
  },
  {
    id: 2,
    titre: 'Mickey feat Tibo in Shape',
    durée: 60,
    genre: GenreFilm['dessin animé'],
    ageMin: 3,
  },
  {
    id: 3,
    titre: 'Rocky',
    durée: 90,
    genre: GenreFilm.action,
    ageMin: 12,
  },
  {
    id: 4,
    titre: 'Le garcon au pyjama rayé',
    durée: 150,
    genre: GenreFilm.drama,
    ageMin: 18,
  },
  {
    id: 5,
    titre: 'Le garcon et le héron',
    durée: 120,
    genre: GenreFilm['dessin animé'],
    ageMin: 10,
  },
];