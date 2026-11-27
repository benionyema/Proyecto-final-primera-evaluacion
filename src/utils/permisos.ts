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

/** ¿Puede este usuario editar o borrar este luchador? (igual que soloDuenio) */
export function esDuenio(luchador: Luchador, usuario: Usuario | null): boolean {
  if (!usuario) return false;
  return idDuenio(luchador) === usuario._id;
}