import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MascotaService } from '../../services/mascota';
import { Navbar } from '../../components/navbar/navbar';
// en el decorador: imports: [..., Navbar],

@Component({
  selector: 'app-registrar-mascota',
  imports: [FormsModule, RouterLink,Navbar],
  templateUrl: './registrar-mascota.html',
  styleUrl: './registrar-mascota.css',
})
export class RegistrarMascota {
  mascota = this.vacia();
  error = '';
  exito = '';

  constructor(private servicio: MascotaService, private router: Router) {}

  private vacia() {
    return {
      nombre: '',
      raza: '',
      edad: null as number | null,
      color: '',
      peso: null as number | null,
      genero: '',
      especie: '',
    };
  }

  ListadoMascotas: any = [];

  registrar() {
    const m = this.mascota;
    this.exito = '';

    if (!m.nombre.trim() || !m.raza.trim() || !m.color.trim() || !m.genero || !m.especie) {
      this.error = 'Todos los campos son obligatorios.';
      return;
    }
    if (m.edad === null || m.edad < 0 || m.edad > 40) {
      this.error = 'La edad debe estar entre 0 y 40 años.';
      return;
    }
    if (m.peso === null || !Number.isInteger(m.peso) || m.peso <= 0) {
      this.error = 'El peso debe ser mayor a 0.';
      return;
    }

    this.ListadoMascotas.push({
      nombre: m.nombre,
      raza: m.raza,
      edad: m.edad,
      color: m.color,
      peso: m.peso,
      genero: m.genero,
      especie: m.especie,
    });

    this.error = '';
    this.exito = `¡${m.nombre} fue registrado correctamente!`;
    this.mascota = this.vacia();
  }

  verRegistros() {
    this.router.navigate(['/ver-registros']);
  }
}