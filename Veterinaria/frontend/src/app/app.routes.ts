import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { Login } from './pages/login/login';
import { CrearCuenta } from './pages/crear-cuenta/crear-cuenta';
import { Inicio } from './pages/inicio/inicio';
import { RegistrarPropietario } from './pages/registrar-propietario/registrar-propietario';
import { Propietarios } from './pages/propietarios/propietarios';
import { RegistrarVeterinario } from './pages/registrar-veterinario/registrar-veterinario';
import { Veterinarios } from './pages/veterinarios/veterinarios';
import { RegistrarMascota } from './pages/registrar-mascota/registrar-mascota';
import { VerRegistros } from './pages/ver-registros/ver-registros';
import { ModificarRegistros } from './pages/modificar-registros/modificar-registros';
import { Carnets } from './pages/carnets/carnets';
import { HistoriaClinica } from './pages/historia-clinica/historia-clinica';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'crear-cuenta', component: CrearCuenta },
  { path: 'inicio', component: Inicio, canActivate: [authGuard] },
  { path: 'propietarios/nuevo', component: RegistrarPropietario, canActivate: [authGuard] },
  { path: 'propietarios', component: Propietarios, canActivate: [authGuard] },
  { path: 'veterinarios/nuevo', component: RegistrarVeterinario, canActivate: [authGuard] },
  { path: 'veterinarios', component: Veterinarios, canActivate: [authGuard] },
  { path: 'registrar-mascota', component: RegistrarMascota, canActivate: [authGuard] },
  { path: 'ver-registros', component: VerRegistros, canActivate: [authGuard] },
  { path: 'modificar-registros/:id', component: ModificarRegistros, canActivate: [authGuard] }, 
  { path: 'carnets', component: Carnets, canActivate: [authGuard] },
  { path: 'historia-clinica', component: HistoriaClinica, canActivate: [authGuard] },
];