import { Routes } from '@angular/router';
import { BalanceCuisine } from './balance-cuisine/balance-cuisine';
import { ToucheMorseParent } from './clavier-morse/touche-morse-parent/touche-morse-parent';
import { PupitreParent } from './regie-sous-titres/pupitre-parent/pupitre-parent';
import { PlanMetro } from './plan-metro/plan-metro';
import { BrouillonParent } from './brouillon-ephemere/brouillon-parent/brouillon-parent';
import { MotMystereParent } from './mot-mystere/mot-mystere-parent/mot-mystere-parent';

export const directiveBisRoutes: Routes = [
  { path: 'mot-mystere', component: MotMystereParent, title: 'Le mot mystère' },
  { path: 'balance-cuisine', component: BalanceCuisine, title: 'Balance de cuisine' },
  { path: 'clavier-morse', component: ToucheMorseParent, title: 'Clavier Morse' },
  { path: 'pupitre', component: PupitreParent, title: 'Régie de sous-titres' },
  { path: 'plan-metro', component: PlanMetro, title: 'Plan de métro' },
  { path: 'brouillon', component: BrouillonParent, title: 'Brouillon éphémère' },
];
