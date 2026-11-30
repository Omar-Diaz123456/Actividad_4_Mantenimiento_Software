import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Historia, HistoriaService } from '../../services/historia';
import { Mascota, MascotaService } from '../../services/mascota';
import { Veterinario, VeterinarioService } from '../../services/veterinario';
import { hoy } from '../../services/validaciones';

@Component({
  selector: 'app-historia-clinica',
  imports: [FormsModule, RouterLink, Navbar],
  templateUrl: './historia-clinica.html',
  styleUrl: './historia-clinica.css',
})
export class HistoriaClinica {
  form = this.vacio();
  error = '';
  exito = '';
  readonly hoy = hoy();

  constructor(
    private historias: HistoriaService,
    private mascotasSrv: MascotaService,
    private vetsSrv: VeterinarioService
  ) {}

  private vacio() {
    return {
      idMascota: null as number | null,
      idVeterinario: null as number | null,
      fecha: '',
      observacion: '',
    };
  }

  get mascotas(): Mascota[] {
    return this.mascotasSrv.listar();
  }

  get veterinarios(): Veterinario[] {
    return this.vetsSrv.listar();
  }

  get lista(): Historia[] {
    return this.historias.listar();
  }

  nombreMascota(id: number) {
    return this.mascotasSrv.obtener(id)?.nombre ?? 'Desconocida';
  }

  nombreVet(id: number) {
    return this.vetsSrv.obtener(id)?.nombre ?? 'Desconocido';
  }

  guardar() {
    const f = this.form;
    this.exito = '';

    if (f.idMascota === null || f.idVeterinario === null || !f.fecha || !f.observacion.trim()) {
      this.error = 'Todos los campos son obligatorios.';
      return;
    }
    if (f.fecha > this.hoy) {
      this.error = 'La fecha no puede ser futura.';
      return;
    }
    if (f.observacion.trim().length < 10) {
      this.error = 'La observación debe tener al menos 10 caracteres.';
      return;
    }

    this.historias.agregar({
      idMascota: f.idMascota,
      idVeterinario: f.idVeterinario,
      fecha: f.fecha,
      observacion: f.observacion.trim(),
    });
    this.error = '';
    this.exito = 'Historia clínica guardada correctamente.';
    this.form = this.vacio();
  }

  eliminar(h: Historia) {
    if (confirm('¿Eliminar esta historia clínica?')) {
      this.historias.eliminar(h.idHistoria);
    }
  }
}