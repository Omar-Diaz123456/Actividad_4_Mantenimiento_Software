import { Injectable } from '@angular/core';
import { guardar, leer, siguienteId } from './almacen';

export interface Historia {
  idHistoria: number;
  idMascota: number;
  idVeterinario: number;
  observacion: string;
  fecha: string; // yyyy-MM-dd
}

@Injectable({ providedIn: 'root' })
export class HistoriaService {
  private historias: Historia[] = leer<Historia[]>('historias', []);

  listar(): Historia[] {
    return this.historias;
  }

  agregar(h: Omit<Historia, 'idHistoria'>) {
    this.historias.push({ ...h, idHistoria: siguienteId(this.historias, 'idHistoria') });
    guardar('historias', this.historias);
  }

  eliminar(id: number) {
    this.historias = this.historias.filter((h) => h.idHistoria !== id);
    guardar('historias', this.historias);
  }

  eliminarPorMascota(idMascota: number) {
    this.historias = this.historias.filter((h) => h.idMascota !== idMascota);
    guardar('historias', this.historias);
  }

  tieneVeterinario(idVeterinario: number): boolean {
    return this.historias.some((h) => h.idVeterinario === idVeterinario);
  }
}