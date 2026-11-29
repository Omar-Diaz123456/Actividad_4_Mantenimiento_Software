import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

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

  constructor(private router: Router) {}

  ingresar() {
    if (!this.correo.trim() || !this.password.trim()) {
      this.error = 'Completa todos los campos.';
      return;
    }
    this.error = '';
    // TODO: conectar con el backend de Omar cuando esté listo
    this.router.navigate(['/registrar-mascota']);
  }
}