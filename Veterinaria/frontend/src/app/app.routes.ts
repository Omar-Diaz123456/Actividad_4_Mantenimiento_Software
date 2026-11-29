import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { CrearCuenta } from './pages/crear-cuenta/crear-cuenta';
import { RegistrarMascota } from './pages/registrar-mascota/registrar-mascota';
import { VerRegistros } from './pages/ver-registros/ver-registros';
import { ModificarRegistros } from './pages/modificar-registros/modificar-registros';
import { Veterinarios } from './pages/veterinarios/veterinarios';
import { HistoriaClinica } from './pages/historia-clinica/historia-clinica';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'crear-cuenta', component: CrearCuenta },
  { path: 'registrar-mascota', component: RegistrarMascota },
  { path: 'ver-registros', component: VerRegistros },
  { path: 'modificar-registros/:id', component: ModificarRegistros },
  { path: 'veterinarios', component: Veterinarios },
{ path: 'historia-clinica', component: HistoriaClinica },
];