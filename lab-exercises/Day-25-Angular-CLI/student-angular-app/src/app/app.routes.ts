import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Students } from './students';
import { Profile } from './profile';
import { AddStudent } from './add-student';
import { Dashboard } from './dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'students', component: Students },
  { path: 'students/:id', component: Profile },
  { path: 'add-student', component: AddStudent },
  { path: 'dashboard', component: Dashboard },
];
