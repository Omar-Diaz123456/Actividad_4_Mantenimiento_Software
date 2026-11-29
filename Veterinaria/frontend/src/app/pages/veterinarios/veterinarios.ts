import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Veterinario, VeterinarioService } from '../../services/veterinario';
import { Navbar } from '../../components/navbar/navbar';
// en el decorador: imports: [..., Navbar],

@Component({
  selector: 'app-veterinarios',
  imports: [FormsModule, RouterLink,Navbar],
  templateUrl: './veterinarios.html',
  styleUrl: './veterinarios.css',
})
export class Veterinarios {
  vet = this.vacio();
  error = '';
  exito = '';

  constructor(private servicio: VeterinarioService) {}

  private vacio() {
    return { nombre: '', numeroDocumento: '', fechaContrato: '', cargo: '', numeroTarjetaProfesional: '' };
  }

  get veterinarios(): Veterinario[] {
    return this.servicio.listar();
  }

  registrar() {
    const v = this.vet;
    this.exito = '';

    if (Object.values(v).some((x) => !x.trim())) {
      this.error = 'Todos los campos son obligatorios.';
      return;
    }
    if (!/^\d{6,12}$/.test(v.numeroDocumento)) {
      this.error = 'El documento debe tener entre 6 y 12 dígitos.';
      return;
    }

    
    return new Promise((Resolve, Reject) => {
      let ListadoVeterinarios = [];
      ListadoVeterinarios.push(v);
      this.servicio.agregar(ListadoVeterinarios).subscribe({
        next: (response) => { 
          alert(response);
          this.exito = `¡${v.nombre} fue registrado correctamente!`;
          this.vet = this.vacio();
          Resolve(response);
        } 
      }) 
    })    
  }

  eliminar(v: Veterinario) {
    if (confirm(`¿Eliminar a ${v.nombre}?`)) {
      this.servicio.eliminar(v.idVeterinario);
    }
  }
}