import { Routes } from '@angular/router';
import {Dashboard} from './pages/dashboard/dashboard';
import {Landing} from './pages/landing/landing';
import {Login} from './auth/login/login';
import {Register} from './auth/register/register';
import {authGuard} from './auth/guard/auth.guard';
import {Profile} from './pages/profile/profile';

export const routes: Routes = [
  { path: '', component: Landing},
  { path: '**', redirectTo: ''},
  { path: 'login', component: Login},
  { path: 'register', component: Register},
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
  },
  {
    path: 'profile',
    component: Profile,
    canActivate: [authGuard],
  }
];
