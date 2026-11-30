import { Injectable } from '@angular/core';
import { guardar, leer, siguienteId } from './almacen';

export interface Vacuna {
  idVacuna: number;
  idMascota: number;
  nombre: string;
  fecha: string;        // yyyy-MM-dd
  proximaDosis: string; // yyyy-MM-dd o vacío
}

@Injectable({ providedIn: 'root' })
export class VacunaService {
  private vacunas: Vacuna[] = leer<Vacuna[]>('vacunas', []);

  listarPorMascota(idMascota: number): Vacuna[] {
    return this.vacunas
      .filter((v) => v.idMascota === idMascota)
      .sort((a, b) => a.fecha.localeCompare(b.fecha));
  }

  agregar(v: Omit<Vacuna, 'idVacuna'>) {
    this.vacunas.push({ ...v, idVacuna: siguienteId(this.vacunas, 'idVacuna') });
    guardar('vacunas', this.vacunas);
  }

  eliminar(id: number) {
    this.vacunas = this.vacunas.filter((v) => v.idVacuna !== id);
    guardar('vacunas', this.vacunas);
  }

  eliminarPorMascota(idMascota: number) {
    this.vacunas = this.vacunas.filter((v) => v.idMascota !== idMascota);
    guardar('vacunas', this.vacunas);
  }
}