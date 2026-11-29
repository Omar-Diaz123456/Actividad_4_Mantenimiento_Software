import { Injectable } from '@angular/core';

export interface Propietario {
  idPropietario: number;
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  numeroDocumento: string;
  genero: string;
  direccion: string;
}

@Injectable({ providedIn: 'root' })
export class SesionService {
  propietarioActivo: Propietario | null = null;

  iniciar(p: Propietario) {
    this.propietarioActivo = p;
  }

  cerrar() {
    this.propietarioActivo = null;
  }
}