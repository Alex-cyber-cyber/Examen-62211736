import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { AutomovilComponent } from './features/automovil/components/automovil';
import { Persona } from './features/persona/components/persona';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'automovil', component: AutomovilComponent },
  { path: 'persona', component: Persona },
  { path: '**', redirectTo: 'Home' },
];
