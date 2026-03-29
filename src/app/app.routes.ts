import { Routes } from '@angular/router';

import { CrearReservaComponent } from './pages/crear-reserva/crear-reserva.component';
import { ListaReservasComponent } from './pages/lista-reservas/lista-reservas.component';

export const routes: Routes = [
  { path: '', redirectTo: 'reservas', pathMatch: 'full' },
  { path: 'reservas', component: ListaReservasComponent },
  { path: 'crear-reserva', component: CrearReservaComponent },
];