import { Routes } from '@angular/router';
import { exercicesRoutes } from './exercices/exercices.routes';
import { Accueil } from './pages/accueil/accueil';
import { PageIntrouvable } from './pages/page-introuvable/page-introuvable';

export const routes: Routes = [
  { path: '', component: Accueil, title: 'Introduction Angular' },
  { path: 'exercices', children: exercicesRoutes },
  { path: '**', component: PageIntrouvable, title: 'Page introuvable' },
];
