import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Veterinario, VeterinarioService } from '../../services/veterinario';

@Component({
  selector: 'app-veterinarios',
  imports: [FormsModule, RouterLink, Navbar],
  templateUrl: './veterinarios.html',
  styleUrl: './veterinarios.css',
})
export class Veterinarios {
  busqueda = '';

  constructor(private servicio: VeterinarioService) {}

  get veterinarios(): Veterinario[] {
    const q = this.busqueda.trim().toLowerCase();
    return this.servicio
      .listar()
      .filter((v) => !q || [v.nombre, v.numeroDocumento, v.cargo].some((c) => c.toLowerCase().includes(q)));
  }

  get total(): number {
    return this.servicio.listar().length;
  }

  eliminar(v: Veterinario) {
    if (!confirm(`¿Eliminar a ${v.nombre}?`)) return;
    if (!this.servicio.eliminar(v.idVeterinario)) {
      alert('No se puede eliminar: tiene historias clínicas asociadas.');
    }
  }
}