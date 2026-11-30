import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SesionService } from '../../services/sesion';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  correo = '';
  password = '';
  error = '';

  constructor(private router: Router, private sesion: SesionService) {}

  ingresar() {
    if (!this.correo.trim() || !this.password.trim()) {
      this.error = 'Completa todos los campos.';
      return;
    }
    if (!this.sesion.login(this.correo, this.password)) {
      this.error = 'Correo o contraseña incorrectos.';
      return;
    }
    this.error = '';
    this.router.navigate(['/inicio']);
  }
}