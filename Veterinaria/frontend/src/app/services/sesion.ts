import { Injectable } from '@angular/core';
import { guardar, leer, siguienteId } from './almacen';

export interface Usuario {
  idPropietario: number;
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  numeroDocumento: string;
  genero: string;
  direccion: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class SesionService {
  private usuarios: Usuario[] = leer<Usuario[]>('usuarios', []);
  propietarioActivo: Usuario | null = leer<Usuario | null>('sesion', null);

  /** Devuelve un mensaje de error, o null si todo salió bien. */
  registrar(datos: Omit<Usuario, 'idPropietario'>): string | null {
    const correo = datos.correo.trim().toLowerCase();

    if (this.usuarios.some((u) => u.correo === correo)) {
      return 'Ya existe una cuenta con ese correo.';
    }
    if (this.usuarios.some((u) => u.numeroDocumento === datos.numeroDocumento)) {
      return 'Ya existe una cuenta con ese número de documento.';
    }

    const nuevo: Usuario = {
      ...datos,
      correo,
      idPropietario: siguienteId(this.usuarios, 'idPropietario'),
    };
    this.usuarios.push(nuevo);
    guardar('usuarios', this.usuarios);
    this.iniciar(nuevo);
    return null;
  }

  login(correo: string, password: string): boolean {
    const u = this.usuarios.find(
      (x) => x.correo === correo.trim().toLowerCase() && x.password === password
    );
    if (!u) return false;
    this.iniciar(u);
    return true;
  }

  private iniciar(u: Usuario) {
    this.propietarioActivo = u;
    guardar('sesion', u);
  }

  cerrar() {
    this.propietarioActivo = null;
    localStorage.removeItem('sesion');
  }
}