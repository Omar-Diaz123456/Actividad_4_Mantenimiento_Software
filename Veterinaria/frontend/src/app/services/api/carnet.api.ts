import { Injectable } from '@angular/core';
import { API_URL } from './api.config';

@Injectable({ providedIn: 'root' })
export class CarnetApi {
  /** URL del PDF que genera el back. Se abre en una pestaña nueva. */
  urlPdf(idMascota: number): string {
    return `${API_URL}/api/pdf/carnet-vacunas/${idMascota}`;
  }
}