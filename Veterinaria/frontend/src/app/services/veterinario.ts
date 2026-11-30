import { Injectable } from '@angular/core';
import { guardar, leer, siguienteId } from './almacen';
import { HistoriaService } from './historia';

export interface Veterinario {
  idVeterinario: number;
  nombre: string;
  numeroDocumento: string;
  fechaContrato: string; // yyyy-MM-dd
  cargo: string;
  numeroTarjetaProfesional: string;
}

@Injectable({ providedIn: 'root' })
export class VeterinarioService {
  private veterinarios: Veterinario[] = leer<Veterinario[]>('veterinarios', []);

  constructor(private historias: HistoriaService) {}

  listar(): Veterinario[] {
    return this.veterinarios;
  }

  obtener(id: number): Veterinario | undefined {
    return this.veterinarios.find((v) => v.idVeterinario === id);
  }

  /** Devuelve un mensaje de error, o null si se guardó bien. */
  agregar(v: Omit<Veterinario, 'idVeterinario'>): string | null {
    if (this.veterinarios.some((x) => x.numeroDocumento === v.numeroDocumento)) {
      return 'Ya existe un veterinario con ese documento.';
    }
    this.veterinarios.push({ ...v, idVeterinario: siguienteId(this.veterinarios, 'idVeterinario') });
    guardar('veterinarios', this.veterinarios);
    return null;
  }

  /** false si no se pudo eliminar porque tiene historias asociadas. */
  eliminar(id: number): boolean {
    if (this.historias.tieneVeterinario(id)) return false;
    this.veterinarios = this.veterinarios.filter((v) => v.idVeterinario !== id);
    guardar('veterinarios', this.veterinarios);
    return true;
  }
}