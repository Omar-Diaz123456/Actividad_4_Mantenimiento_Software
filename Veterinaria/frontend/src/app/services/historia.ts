import { Injectable } from '@angular/core';

export interface Historia {
  idHistoria: number;
  idMascota: number;
  idVeterinario: number;
  observacion: string;
  fecha: string; // formato yyyy-MM-dd
}

@Injectable({ providedIn: 'root' })
export class HistoriaService {
  private historias: Historia[] = [];
  private contador = 1;

  listar(): Historia[] {
    return this.historias;
  }

  agregar(h: Omit<Historia, 'idHistoria'>) {
    this.historias.push({ ...h, idHistoria: this.contador++ });
    // TODO: POST al backend de Omar
  }

  eliminar(id: number) {
    this.historias = this.historias.filter((h) => h.idHistoria !== id);
    // TODO: DELETE al backend de Omar
  }
}