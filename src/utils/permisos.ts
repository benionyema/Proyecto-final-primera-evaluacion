import type { Luchador, Usuario } from '../types';

/** Devuelve el id del dueño, sea string u objeto populado */
export function idDuenio(luchador: Luchador): string | null {
  const c = luchador.creadoPor;
  if (!c) return null;
  return typeof c === 'string' ? c : c._id;
}

export function esAdmin(usuario: Usuario | null): boolean {
  return usuario?.rol === 'admin';
}

/** ¿Puede editar o borrar este luchador? (misma regla que soloDuenio) */
export function puedeModificarLuchador(
  luchador: Luchador,
  usuario: Usuario | null
): boolean {
  if (!usuario) return false;
  return esAdmin(usuario) || idDuenio(luchador) === usuario._id;
}

/** Nombre del creador para mostrarlo en tablas */
export function nombreCreador(luchador: Luchador): string {
  const c = luchador.creadoPor;
  if (!c) return '—'; // luchadores del seed, sin dueño
  return typeof c === 'string' ? c : c.nombre;
}