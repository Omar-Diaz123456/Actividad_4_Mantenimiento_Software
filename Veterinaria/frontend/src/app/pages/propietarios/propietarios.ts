import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { MascotaService } from '../../services/mascota';
import { Propietario, PropietarioService } from '../../services/propietario';

@Component({
  selector: 'app-propietarios',
  imports: [FormsModule, RouterLink, Navbar],
  templateUrl: './propietarios.html',
})
export class Propietarios {
  busqueda = '';

  constructor(private servicio: PropietarioService, private mascotasSrv: MascotaService) {}

  get propietarios(): Propietario[] {
    const q = this.busqueda.trim().toLowerCase();
    return this.servicio
      .listar()
      .filter((p) => !q || [p.nombres, p.apellidos, p.numeroDocumento, p.correo].some((c) => c.toLowerCase().includes(q)));
  }

  get total(): number {
    return this.servicio.listar().length;
  }

  cantidadMascotas(id: number): number {
    return this.mascotasSrv.listar().filter((m) => m.idPropietario === id).length;
  }

  eliminar(p: Propietario) {
    if (!confirm(`¿Eliminar a ${p.nombres} ${p.apellidos}?`)) return;
    if (!this.servicio.eliminar(p.idPropietario)) {
      alert('No se puede eliminar: tiene mascotas registradas.');
    }
  }
}
