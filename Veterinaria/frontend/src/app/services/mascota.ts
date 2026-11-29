import { Injectable } from '@angular/core';
import { SesionService } from './sesion';
import { HttpClient } from '@angular/common/http';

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
  private mascotas: Mascota[] = [];
  private contador = 1;

  constructor(private sesion: SesionService, private http: HttpClient) {}

  private UrlConsultarMascotas = "http://127.0.0.1:8080/ListarMascotas/"

  listar(): Mascota[] {
    return this.mascotas;
  }

  ListarMascotas(Listado: any, Pagina: number, Size: number) {
    let UrlNueva = this.UrlConsultarMascotas + Pagina + "/" + Size;
    return this.http.post(UrlNueva, Listado.Datos);
  }

  obtener(id: number): Mascota | undefined {
    return this.mascotas.find((m) => m.idMascota === id);
  }

  agregar(m: Omit<Mascota, 'idMascota' | 'idPropietario'>) {
    this.mascotas.push({
      ...m,
      idMascota: this.contador++,
      // Propietario activo; si entró por login sin crear cuenta, usa 1 por ahora
      idPropietario: this.sesion.propietarioActivo?.idPropietario ?? 1,
    });
    // TODO: POST http://localhost:8080/api/mascotas
  }

  actualizar(m: Mascota) {
    const i = this.mascotas.findIndex((x) => x.idMascota === m.idMascota);
    if (i >= 0) this.mascotas[i] = { ...m };
    // TODO: PUT http://localhost:8080/api/mascotas/{id}
  }

  eliminar(id: number) {
    this.mascotas = this.mascotas.filter((m) => m.idMascota !== id);
    // TODO: DELETE http://localhost:8080/api/mascotas/{id}
  }
}