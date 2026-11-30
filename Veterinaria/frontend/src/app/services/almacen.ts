export function leer<T>(clave: string, defecto: T): T {
  try {
    const valor = localStorage.getItem(clave);
    return valor ? (JSON.parse(valor) as T) : defecto;
  } catch {
    return defecto;
  }
}

export function guardar(clave: string, valor: unknown): void {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // si el navegador bloquea el almacenamiento, la app sigue en memoria
  }
}

export function siguienteId(lista: { [k: string]: any }[], campo: string): number {
  return lista.reduce((max, x) => Math.max(max, x[campo]), 0) + 1;
}