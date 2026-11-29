import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Mascota, MascotaService } from '../../services/mascota';

@Component({
  selector: 'app-modificar-registros',
  imports: [FormsModule, RouterLink],
  templateUrl: './modificar-registros.html',
  styleUrl: './modificar-registros.css',
})
export class ModificarRegistros {
  mascota: Mascota | null = null;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private servicio: MascotaService,
    private router: Router
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const encontrada = this.servicio.obtener(id);
    this.mascota = encontrada ? { ...encontrada } : null;
  }

  guardar() {
    const m = this.mascota!;
    if (!m.nombre.trim() || !m.raza.trim() || !m.color.trim() || !m.genero || !m.especie) {
      this.error = 'Todos los campos son obligatorios.';
      return;
    }
    if (m.edad === null || m.edad < 0 || m.edad > 40) {
      this.error = 'La edad debe estar entre 0 y 40 años.';
      return;
    }
    if (m.peso === null || !Number.isInteger(m.peso) || m.peso <= 0) {
      this.error = 'El peso debe ser un número entero mayor a 0.';
      return;
    }
    this.servicio.actualizar(m);
    this.router.navigate(['/ver-registros']);
  }
}