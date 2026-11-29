import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Veterinario {
  idVeterinario: number;
  nombre: string;
  numeroDocumento: string;
  fechaContrato: string; // formato yyyy-MM-dd
  cargo: string;
  numeroTarjetaProfesional: string;
}

@Injectable({ providedIn: 'root' })
export class VeterinarioService {

  private UrlInsertarVeterinario = "http://localhost:8080/InsertarVeterinario";

  private veterinarios: Veterinario[] = [];
  private contador = 1;

  constructor(private http: HttpClient) {}

  listar(): Veterinario[] {
    return this.veterinarios;
  }

  obtener(id: number): Veterinario | undefined {
    return this.veterinarios.find((v) => v.idVeterinario === id);
  }

  agregar(v: any) {
    //this.veterinarios.push({ ...v, idVeterinario: this.contador++ });
    // TODO: POST al backend de Omar
    return this.http.post(this.UrlInsertarVeterinario, v);
  }

  eliminar(id: number) {
    this.veterinarios = this.veterinarios.filter((v) => v.idVeterinario !== id);
    // TODO: DELETE al backend de Omar
  }
}