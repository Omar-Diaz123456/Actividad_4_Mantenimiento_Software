import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Mascota, MascotaService } from '../../services/mascota';
import { Navbar } from '../../components/navbar/navbar';
// en el decorador: imports: [..., Navbar],
@Component({
  selector: 'app-ver-registros',
  imports: [RouterLink,Navbar],
  templateUrl: './ver-registros.html',
  styleUrl: './ver-registros.css',
})
export class VerRegistros {
  constructor(private servicio: MascotaService, private router: Router) {}

  get mascotas(): Mascota[] {
    return this.servicio.listar();
  }

  editar(id: number) {
    this.router.navigate(['/modificar-registros', id]);
  }

  eliminar(m: Mascota) {
    if (confirm(`¿Eliminar a ${m.nombre}?`)) {
      this.servicio.eliminar(m.idMascota);
    }
  }
}