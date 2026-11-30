import { Injectable } from '@angular/core';
import { guardar, leer, siguienteId } from './almacen';
import { HistoriaService } from './historia';
import { VacunaService } from './vacuna';

export interface Mascota {
  idMascota: number;
  idPropietario: number;
  nombre: string;
  raza: string;
  edad: number;
  color: string;
  peso: number;
  genero: string;
  especie: string;
}

@Injectable({ providedIn: 'root' })
export class MascotaService {
  private mascotas: Mascota[] = leer<Mascota[]>('mascotas', []);

  constructor(private historias: HistoriaService, private vacunas: VacunaService) {}

  listar(): Mascota[] {
    return this.mascotas;
  }

  obtener(id: number): Mascota | undefined {
    return this.mascotas.find((m) => m.idMascota === id);
  }

  tienePropietario(idPropietario: number): boolean {
    return this.mascotas.some((m) => m.idPropietario === idPropietario);
  }

  agregar(m: Omit<Mascota, 'idMascota'>) {
    this.mascotas.push({ ...m, idMascota: siguienteId(this.mascotas, 'idMascota') });
    guardar('mascotas', this.mascotas);
  }

  actualizar(m: Mascota) {
    const i = this.mascotas.findIndex((x) => x.idMascota === m.idMascota);
    if (i >= 0) this.mascotas[i] = { ...m };
    guardar('mascotas', this.mascotas);
  }

  eliminar(id: number) {
    this.mascotas = this.mascotas.filter((m) => m.idMascota !== id);
    guardar('mascotas', this.mascotas);
    this.historias.eliminarPorMascota(id);
    this.vacunas.eliminarPorMascota(id);
  }
}