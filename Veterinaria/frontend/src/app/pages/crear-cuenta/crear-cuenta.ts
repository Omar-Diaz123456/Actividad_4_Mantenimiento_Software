import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SesionService } from '../../services/sesion';
import { CommonModule } from '@angular/common';
import { Propietarios } from '../../services/propietarios';


@Component({
  selector: 'app-crear-cuenta',
  imports: [FormsModule, RouterLink, CommonModule],
  standalone: true,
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
    mascotas: [] as any[],
  };

  error = '';
  datosValidos = false;

  // NUEVO: modelo de mascota
  mascota = {
    nombre: '',
    raza: '',
    edad: 0,
    color: '',
    peso: 0,
    genero: '',
    especie: '',
  };

  errorMascota = '';
  mascotaCreadaOk = false;
  listadoMascotas: any[] = [];

  constructor(private router: Router, private sesion: SesionService, private PropietarioService: Propietarios) {}

  validar(): boolean {
    const p = this.propietario;    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.correo)) {
      this.error = 'El correo no es válido.';
      return false;
    }
    if (!/^\d{7,10}$/.test(p.telefono)) {
      this.error = 'El teléfono debe tener entre 7 y 10 dígitos.';
      return false;
    }
    if (!/^\d{6,12}$/.test(p.numeroDocumento)) {
      this.error = 'El documento debe tener entre 6 y 12 dígitos.';
      return false;
    }
    if (p.genero == "") {
      this.error = 'El género debe ser M o F.';
      return false;
    }

    if(this.listadoMascotas.length === 0) {
      this.error = 'Debe agregar al menos una mascota.';
      return false;
    }
    return true;
  }

  crearCuenta() {
    if (!this.validar()) {
      this.datosValidos = false;
      return;
    }
    this.error = '';
    this.datosValidos = true;

    return new Promise((Resolve, Reject) => {
      this.propietario.mascotas = this.listadoMascotas;
      let ListadoPropietarios = [];
      ListadoPropietarios.push(this.propietario);
      this.PropietarioService.InsertarPropietario(ListadoPropietarios).subscribe({
        next: (response) => {
          alert(response);
          Resolve(response);
        }
      });
    });
  }

  // NUEVO: validación mascota
  validarMascota(): boolean {
    const m = this.mascota;

    if (!m.nombre.trim() || !m.raza.trim() || !m.color.trim() || !m.genero.trim() || !m.especie.trim()) {
      this.errorMascota = 'Todos los campos de la mascota son obligatorios (excepto edad/peso).';
      return false;
    }

    if (m.edad === null || m.edad === undefined || Number.isNaN(Number(m.edad))) {
      this.errorMascota = 'La edad debe ser un número válido.';
      return false;
    }
    if (Number(m.edad) < 0) {
      this.errorMascota = 'La edad no puede ser negativa.';
      return false;
    }

    if (m.peso === null || m.peso === undefined || Number.isNaN(Number(m.peso))) {
      this.errorMascota = 'El peso debe ser un número válido.';
      return false;
    }
    if (Number(m.peso) < 0) {
      this.errorMascota = 'El peso no puede ser negativo.';
      return false;
    }

    this.errorMascota = '';
    return true;
  }

  // NUEVO: guardar mascota (placeholder POST)
  crearMascota() {
    if (!this.validarMascota()) {
      this.mascotaCreadaOk = false;
      return;
    }

    this.mascotaCreadaOk = false;
    let mascota = {
      nombre: this.mascota.nombre,
      raza: this.mascota.raza,
      edad: this.mascota.edad,
      color: this.mascota.color,
      peso: this.mascota.peso,
      genero: this.mascota.genero,
      especie: this.mascota.especie,
    };

    this.listadoMascotas.push(mascota);
    this.mascotaCreadaOk = true;
    this.errorMascota = '';
  }

  reiniciarMascota() {
    this.mascota = {
      nombre: '',
      raza: '',
      edad: 0,
      color: '',
      peso: 0,
      genero: '',
      especie: '',
    };
    this.errorMascota = '';
    this.mascotaCreadaOk = false;
  }

  continuar() {
    this.router.navigate(['/registrar-mascota']);
  }

  corregir() {
    this.datosValidos = false;
  }
}
