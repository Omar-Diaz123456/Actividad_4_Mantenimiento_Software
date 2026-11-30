import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Mascota, MascotaService } from '../../services/mascota';
import { PropietarioService } from '../../services/propietario';
import { Vacuna, VacunaService } from '../../services/vacuna';
import { hoy } from '../../services/validaciones';

@Component({
  selector: 'app-carnet',
  imports: [FormsModule, RouterLink, Navbar],
  templateUrl: './carnet.html',
})
export class Carnet {
  mascota: Mascota | undefined;
  form = { nombre: '', fecha: '', proximaDosis: '' };
  error = '';
  abierto = false; // carnet visual abierto
  cara: 'datos' | 'vacunas' = 'datos';
  readonly hoy = hoy();
  readonly sugeridas = ['Rabia', 'Parvovirus', 'Moquillo', 'Hepatitis', 'Bordetella', 'Triple felina', 'Leucemia felina'];

  constructor(
    route: ActivatedRoute,
    mascotas: MascotaService,
    private propietarios: PropietarioService,
    private vacunas: VacunaService
  ) {
    this.mascota = mascotas.obtener(Number(route.snapshot.paramMap.get('id')));
  }

  get propietario(): string {
    const p = this.propietarios.obtener(this.mascota!.idPropietario);
    return p ? `${p.nombres} ${p.apellidos}` : '—';
  }

  get lista(): Vacuna[] {
    return this.vacunas.listarPorMascota(this.mascota!.idMascota);
  }

  get vencidas(): number {
    return this.lista.filter((v) => v.proximaDosis && v.proximaDosis < this.hoy).length;
  }

  aplicar() {
    const f = this.form;
    if (!f.nombre.trim() || !f.fecha) {
      this.error = 'El nombre de la vacuna y la fecha son obligatorios.';
      return;
    }
    if (f.fecha > this.hoy) {
      this.error = 'La fecha de aplicación no puede ser futura.';
      return;
    }
    if (f.proximaDosis && f.proximaDosis < f.fecha) {
      this.error = 'La próxima dosis no puede ser anterior a la aplicación.';
      return;
    }
    if (this.lista.some((v) => v.nombre.toLowerCase() === f.nombre.trim().toLowerCase() && v.fecha === f.fecha)) {
      this.error = 'Esa vacuna ya está registrada en esa fecha.';
      return;
    }
    this.vacunas.agregar({
      idMascota: this.mascota!.idMascota,
      nombre: f.nombre.trim(),
      fecha: f.fecha,
      proximaDosis: f.proximaDosis,
    });
    this.error = '';
    this.form = { nombre: '', fecha: '', proximaDosis: '' };
  }

  eliminar(v: Vacuna) {
    if (confirm(`¿Eliminar la vacuna ${v.nombre}?`)) this.vacunas.eliminar(v.idVacuna);
  }

  abrir() {
    this.cara = 'datos';
    this.abierto = true;
  }

  cerrar() {
    this.abierto = false;
  }

  imprimir() {
    window.print();
  }
}