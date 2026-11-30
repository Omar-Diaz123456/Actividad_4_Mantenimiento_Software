import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL } from './api.config';

export interface HistoriaApi {
  observacion: string;
  fecha: string; // yyyy-MM-dd
}

@Injectable({ providedIn: 'root' })
export class HistoriaApiService {
  constructor(private http: HttpClient) {}

  /** Los ids de mascota y veterinario viajan en la URL, no en el cuerpo. */
  insertar(idMascota: number, idVeterinario: number, datos: HistoriaApi) {
    return this.http.post(
      `${API_URL}/InsertarHistoriaClinica/${idMascota}/${idVeterinario}`,
      [datos],
      { responseType: 'text' }
    );
  }
}