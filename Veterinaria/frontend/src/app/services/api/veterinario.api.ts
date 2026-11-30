import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL, Pagina } from './api.config';

export interface VeterinarioApi {
  idVeterinario?: number;
  nombre: string;
  numeroDocumento: string;
  fechaContrato: string; // yyyy-MM-dd (LocalDate en Java)
  cargo: string;
  numeroTarjetaProfesional: string;
}

@Injectable({ providedIn: 'root' })
export class VeterinariosApi {
  private urlListar = `${API_URL}/ListarVeterinario`;
  private urlInsertar = `${API_URL}/InsertarVeterinario`;

  constructor(private http: HttpClient) {}

  listar(pagina = 0, size = 10) {
    return this.http.get<Pagina<VeterinarioApi>>(`${this.urlListar}/${pagina}/${size}`);
  }

  insertar(datos: VeterinarioApi) {
    return this.http.post(this.urlInsertar, [datos], { responseType: 'text' });
  }
}