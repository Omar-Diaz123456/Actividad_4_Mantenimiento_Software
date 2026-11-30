import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { MascotaService } from '../../services/mascota';
import { Propietario, PropietarioService } from '../../services/propietario';
import { soloLetras } from '../../services/validaciones';

@Component({
  selector: 'app-registrar-mascota',
  imports: [FormsModule, RouterLink, Navbar],
  templateUrl: './registrar-mascota.html',
  styleUrl: './registrar-mascota.css',
})
export class RegistrarMascota {
  mascota = this.vacia();
  error = '';
  exito = '';

  constructor(private servicio: MascotaService, private propietariosSrv: PropietarioService) {}

  get propietarios(): Propietario[] {
    return this.propietariosSrv.listar();
  }

  private vacia() {
    return {
      idPropietario: null as number | null,
      nombre: '',
      raza: '',
      edad: null as number | null,
      color: '',
      peso: null as number | null,
      genero: '',
      especie: '',
    };
  }

  registrar() {
    const m = this.mascota;
    this.exito = '';

    if (m.idPropietario === null) {
      this.error = 'Debes seleccionar el propietario.';
      return;
    }
    if (!m.nombre.trim() || !m.raza.trim() || !m.color.trim() || !m.genero || !m.especie) {
      this.error = 'Todos los campos son obligatorios.';
      return;
    }
    if (m.nombre.trim().length < 2) {
      this.error = 'El nombre debe tener al menos 2 caracteres.';
      return;
    }
    if (!soloLetras(m.raza) || !soloLetras(m.color)) {
      this.error = 'Raza y color solo pueden tener letras.';
      return;
    }
    if (m.edad === null || !Number.isInteger(m.edad) || m.edad < 0 || m.edad > 40) {
      this.error = 'La edad debe ser un número entero entre 0 y 40.';
      return;
    }
    if (m.peso === null || !Number.isInteger(m.peso) || m.peso <= 0) {
      this.error = 'El peso debe ser un número entero mayor a 0.';
      return;
    }

    this.servicio.agregar({
      idPropietario: m.idPropietario,
      nombre: m.nombre.trim(),
      raza: m.raza.trim(),
      edad: m.edad,
      color: m.color.trim(),
      peso: m.peso,
      genero: m.genero,
      especie: m.especie,
    });

    this.error = '';
    this.exito = `¡${m.nombre} fue registrado correctamente!`;
    this.mascota = this.vacia();
  }
}