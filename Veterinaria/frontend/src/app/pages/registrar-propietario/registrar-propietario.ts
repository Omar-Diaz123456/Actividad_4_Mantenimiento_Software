import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { PropietarioService } from '../../services/propietario';
import { correoValido, documentoValido, soloLetras, telefonoValido } from '../../services/validaciones';

@Component({
  selector: 'app-registrar-propietario',
  imports: [FormsModule, RouterLink, Navbar],
  templateUrl: './registrar-propietario.html',
})
export class RegistrarPropietario {
  p = this.vacio();
  error = '';
  exito = '';

  constructor(private servicio: PropietarioService) {}

  private vacio() {
    return { nombres: '', apellidos: '', correo: '', telefono: '', numeroDocumento: '', genero: '', direccion: '' };
  }

  registrar() {
    const p = this.p;
    this.exito = '';

    if (Object.values(p).some((v) => !v.trim())) {
      this.error = 'Todos los campos son obligatorios.';
    } else if (!soloLetras(p.nombres) || !soloLetras(p.apellidos)) {
      this.error = 'Nombres y apellidos solo pueden tener letras.';
    } else if (!correoValido(p.correo)) {
      this.error = 'El correo no es válido.';
    } else if (!telefonoValido(p.telefono)) {
      this.error = 'El teléfono debe tener entre 7 y 10 dígitos.';
    } else if (!documentoValido(p.numeroDocumento)) {
      this.error = 'El documento debe tener entre 6 y 12 dígitos.';
    } else {
      const errorServicio = this.servicio.agregar({ ...p });
      if (!errorServicio) {
        this.error = '';
        this.exito = `${p.nombres} ${p.apellidos} fue registrado correctamente.`;
        this.p = this.vacio();
        return;
      }
      this.error = errorServicio;
    }
  }
}