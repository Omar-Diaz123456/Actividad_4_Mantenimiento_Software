import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { VeterinarioService } from '../../services/veterinario';
import { documentoValido, hoy, soloLetras, tarjetaValida } from '../../services/validaciones';

@Component({
  selector: 'app-registrar-veterinario',
  imports: [FormsModule, RouterLink, Navbar],
  templateUrl: './registrar-veterinario.html',
})
export class RegistrarVeterinario {
  vet = this.vacio();
  error = '';
  exito = '';
  readonly hoy = hoy();

  constructor(private servicio: VeterinarioService) {}

  private vacio() {
    return { nombre: '', numeroDocumento: '', fechaContrato: '', cargo: '', numeroTarjetaProfesional: '' };
  }

  registrar() {
    const v = this.vet;
    this.exito = '';

    if (Object.values(v).some((x) => !x.trim())) {
      this.error = 'Todos los campos son obligatorios.';
    } else if (!soloLetras(v.nombre)) {
      this.error = 'El nombre solo puede tener letras.';
    } else if (!documentoValido(v.numeroDocumento)) {
      this.error = 'El documento debe tener entre 6 y 12 dígitos.';
    } else if (!soloLetras(v.cargo)) {
      this.error = 'El cargo solo puede tener letras.';
    } else if (v.fechaContrato > this.hoy) {
      this.error = 'La fecha de contrato no puede ser futura.';
    } else if (!tarjetaValida(v.numeroTarjetaProfesional)) {
      this.error = 'La tarjeta profesional debe tener entre 4 y 15 caracteres (letras, números o guion).';
    } else {
      const errorServicio = this.servicio.agregar({ ...v });
      if (!errorServicio) {
        this.error = '';
        this.exito = `${v.nombre} fue registrado correctamente.`;
        this.vet = this.vacio();
        return;
      }
      this.error = errorServicio;
    }
  }
}
