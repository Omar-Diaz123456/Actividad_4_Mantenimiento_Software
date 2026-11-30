import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SesionService } from '../../services/sesion';
import { correoValido, documentoValido, soloLetras, telefonoValido } from '../../services/validaciones';

@Component({
  selector: 'app-crear-cuenta',
  imports: [FormsModule, RouterLink],
  templateUrl: './crear-cuenta.html',
  styleUrl: './crear-cuenta.css',
})
export class CrearCuenta {
  propietario = {
    nombres: '',
    apellidos: '',
    correo: '',
    telefono: '',
    numeroDocumento: '',
    genero: '',
    direccion: '',
    password: '',
  };
  confirmar = '';

  error = '';
  datosValidos = false; // true => muestra los datos de la cuenta creada

  constructor(private router: Router, private sesion: SesionService) {}

  validar(): boolean {
    const p = this.propietario;

    if (Object.values(p).some((v) => !v.trim()) || !this.confirmar.trim()) {
      this.error = 'Todos los campos son obligatorios.';
      return false;
    }
    if (!soloLetras(p.nombres) || !soloLetras(p.apellidos)) {
      this.error = 'Nombres y apellidos solo pueden tener letras.';
      return false;
    }
    if (!correoValido(p.correo)) {
      this.error = 'El correo no es válido.';
      return false;
    }
    if (!telefonoValido(p.telefono)) {
      this.error = 'El teléfono debe tener entre 7 y 10 dígitos.';
      return false;
    }
    if (!documentoValido(p.numeroDocumento)) {
      this.error = 'El documento debe tener entre 6 y 12 dígitos.';
      return false;
    }
    if (p.password.length < 6) {
      this.error = 'La contraseña debe tener mínimo 6 caracteres.';
      return false;
    }
    if (p.password !== this.confirmar) {
      this.error = 'Las contraseñas no coinciden.';
      return false;
    }
    return true;
  }

  crearCuenta() {
    if (!this.validar()) {
      this.datosValidos = false;
      return;
    }
    const errorServicio = this.sesion.registrar({ ...this.propietario });
    if (errorServicio) {
      this.error = errorServicio;
      this.datosValidos = false;
      return;
    }
    this.error = '';
    this.datosValidos = true;
  }

  continuar() {
    this.router.navigate(['/inicio']);
  }
}