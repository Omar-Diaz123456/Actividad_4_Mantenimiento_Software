export const soloLetras = (v: string) => /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]{2,}$/.test(v.trim());
export const correoValido = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const telefonoValido = (v: string) => /^\d{7,10}$/.test(v);
export const documentoValido = (v: string) => /^\d{6,12}$/.test(v);
export const tarjetaValida = (v: string) => /^[A-Za-z0-9-]{4,15}$/.test(v);

/** Fecha de hoy en formato yyyy-MM-dd (hora local). */
export function hoy(): string {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}