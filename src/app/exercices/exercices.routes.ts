import { Routes } from '@angular/router';
import { introductionAngularRoutes } from './introduction-angular/introduction-angular.routes';
import { distancielRoutes } from './distanciel/distanciel.routes';
import { directiveBisRoutes } from './directive-bis/directive-bis.routes';
import { routageAngularRoutes } from './routage-angular/routage-angular.routes';
import { Exercices } from './catalogue/exercices';
import { serviceInjection } from './service-injection/service-injection.route';

export const exercicesRoutes: Routes = [
  { path: '', component: Exercices, title: 'Mes exercices' },
  ...introductionAngularRoutes,
  ...distancielRoutes,
  ...directiveBisRoutes,
  ...routageAngularRoutes,
  ...serviceInjection,
];
