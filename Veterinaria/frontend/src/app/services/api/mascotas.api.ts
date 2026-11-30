import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL, Pagina } from './api.config';

export interface MascotaApi {
  idMascota?: number;
  nombre: string;
  raza: string;
  edad: number;
  color: string;
  peso: number;
  genero: string;
  especie: string;
}

@Injectable({ providedIn: 'root' })
export class MascotasApi {
  private urlListar = `${API_URL}/ListarMascotas`;

  constructor(private http: HttpClient) {}

  listar(pagina = 0, size = 10) {
    return this.http.get<Pagina<MascotaApi>>(`${this.urlListar}/${pagina}/${size}`);
  }

  // PENDIENTE: Omar debe crear /InsertarMascotas (ver nota abajo)
}