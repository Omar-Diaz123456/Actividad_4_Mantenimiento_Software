import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { CarnetApi } from '../../services/api/carnet.api';
import { Mascota, MascotaService } from '../../services/mascota';
import { PropietarioService } from '../../services/propietario';
import { VacunaService } from '../../services/vacuna';

@Component({
  selector: 'app-carnets',
  imports: [FormsModule, RouterLink, Navbar],
  templateUrl: './carnets.html',
})
export class Carnets {
  busqueda = '';

  constructor(
    private mascotasSrv: MascotaService,
    private propietarios: PropietarioService,
    private vacunas: VacunaService,
    private carnetApi: CarnetApi
  ) {}

  get mascotas(): Mascota[] {
    const q = this.busqueda.trim().toLowerCase();
    return this.mascotasSrv
      .listar()
      .filter((m) => !q || [m.nombre, m.especie, m.raza].some((c) => c.toLowerCase().includes(q)));
  }

  get total(): number {
    return this.mascotasSrv.listar().length;
  }

  nombrePropietario(id: number): string {
    const p = this.propietarios.obtener(id);
    return p ? `${p.nombres} ${p.apellidos}` : '—';
  }

  cantidadVacunas(idMascota: number): number {
    return this.vacunas.listarPorMascota(idMascota).length;
  }

  urlPdf(idMascota: number): string {
    return this.carnetApi.urlPdf(idMascota);
  }
}