export const API_URL = 'http://localhost:8080';

/** Forma de la respuesta paginada de Spring (Page<T>). */
export interface Pagina<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number; // página actual (empieza en 0)
  size: number;
}