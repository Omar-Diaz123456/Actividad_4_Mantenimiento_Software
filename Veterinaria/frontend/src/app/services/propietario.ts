import { Injectable } from '@angular/core';
import { guardar, leer, siguienteId } from './almacen';
import { MascotaService } from './mascota';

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
export class PropietarioService {
  private lista: Propietario[] = leer<Propietario[]>('clientes', []);

  constructor(private mascotas: MascotaService) {}

  listar(): Propietario[] {
    return this.lista;
  }

  obtener(id: number): Propietario | undefined {
    return this.lista.find((p) => p.idPropietario === id);
  }

  /** Devuelve un mensaje de error, o null si se guardó bien. */
  agregar(p: Omit<Propietario, 'idPropietario'>): string | null {
    const correo = p.correo.trim().toLowerCase();
    if (this.lista.some((x) => x.numeroDocumento === p.numeroDocumento)) {
      return 'Ya existe un propietario con ese documento.';
    }
    if (this.lista.some((x) => x.correo === correo)) {
      return 'Ya existe un propietario con ese correo.';
    }
    this.lista.push({ ...p, correo, idPropietario: siguienteId(this.lista, 'idPropietario') });
    guardar('clientes', this.lista);
    return null;
  }

  /** false si no se puede eliminar porque tiene mascotas. */
  eliminar(id: number): boolean {
    if (this.mascotas.tienePropietario(id)) return false;
    this.lista = this.lista.filter((p) => p.idPropietario !== id);
    guardar('clientes', this.lista);
    return true;
  }
}