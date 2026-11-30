import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URL, Pagina } from './api.config';

export interface PropietarioApi {
  idPropietario?: number;
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  numeroDocumento: string;
  genero: string;
  direccion: string;
}

@Injectable({ providedIn: 'root' })
export class PropietariosApi {
  private urlListar = `${API_URL}/ListarPropietarios`;
  private urlInsertar = `${API_URL}/InsertarPropietarios`;

  constructor(private http: HttpClient) {}

  listar(pagina = 0, size = 10) {
    return this.http.get<Pagina<PropietarioApi>>(`${this.urlListar}/${pagina}/${size}`);
  }

  /** El back recibe un arreglo, por eso se envía [datos]. Responde texto. */
  insertar(datos: PropietarioApi) {
    return this.http.post(this.urlInsertar, [datos], { responseType: 'text' });
  }

    /** Debe incluir idPropietario. Responde texto. */
  modificar(datos: PropietarioApi) {
    return this.http.put(`${API_URL}/ModificarPropietario`, datos, { responseType: 'text' });
  }
}