import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Mascota, MascotaService } from '../../services/mascota';
import { PropietarioService } from '../../services/propietario';

@Component({
  selector: 'app-ver-registros',
  imports: [FormsModule, RouterLink, Navbar],
  templateUrl: './ver-registros.html',
  styleUrl: './ver-registros.css',
})
export class VerRegistros {
  busqueda = '';

  // 1. CONSTRUCTOR (reemplaza el anterior)
  constructor(
    private servicio: MascotaService,
    private router: Router,
    private propietarios: PropietarioService
  ) {}

  get mascotas(): Mascota[] {
    const q = this.busqueda.trim().toLowerCase();
    return this.servicio
      .listar()
      .filter((m) => !q || [m.nombre, m.especie, m.raza, m.color].some((c) => c.toLowerCase().includes(q)));
  }

  get total(): number {
    return this.servicio.listar().length;
  }

  // 2. MÉTODO NUEVO: nombre del propietario
  nombrePropietario(id: number): string {
    const p = this.propietarios.obtener(id);
    return p ? `${p.nombres} ${p.apellidos}` : '—';
  }

  // 3. MÉTODO NUEVO: ir al carnet de vacunas
  carnet(id: number) {
    this.router.navigate(['/carnet', id]);
  }

  editar(id: number) {
    this.router.navigate(['/modificar-registros', id]);
  }

  eliminar(m: Mascota) {
    if (confirm(`¿Eliminar a ${m.nombre}? También se borrarán sus historias clínicas.`)) {
      this.servicio.eliminar(m.idMascota);
    }
  }
}