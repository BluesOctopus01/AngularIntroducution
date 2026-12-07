import { Routes } from '@angular/router';
import { ContactComponent } from './contact-component/contact-component';
import { ServiceComponent } from './service-component/service-component';
import { RoutageAngular } from './routage-angular/routage-angular';
import { DashboardComponent } from './dashboard-component/dashboard-component';
import { ProfileComponent } from './profile-component/profile-component';
import { HomeComponent } from './home-component/home-component';
import { NotFoundComponent } from './not-found-component/not-found-component';
import { authGuard } from '../../guard/auth-guard';

export const routageAngularRoutes: Routes = [
  {
    path: 'routage-angular',
    children: [
      { path: '', component: RoutageAngular, title: 'Création de composants et routes de base' },
      { path: 'contact', component: ContactComponent, title: 'Contact' },
      { path: 'service', component: ServiceComponent, title: 'Service' },
      {
        path: 'dashboard',
        canActivate: [authGuard],
        children: [
          { path: '', component: DashboardComponent, title: 'Tableau de bord' },
          { path: 'profile', component: ProfileComponent, title: 'Profil' },
        ],
      },
      {
        path: 'redirections',
        children: [
          {
            path: '',
            redirectTo: '/exercices/routage-angular/redirections/home',
            pathMatch: 'full',
          },
          { path: 'home', component: HomeComponent, title: 'Home' },
          { path: '**', component: NotFoundComponent, title: 'Not Found' },
        ],
      },
    ],
  },
];
