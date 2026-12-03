import type { ResultadoPelea } from '../types';

export const RESULTADOS: ResultadoPelea[] = ['Victoria', 'Derrota', 'Empate'];

export const METODOS_COMUNES = [
  'KO', 'TKO', 'Sumisión', 'Decisión unánime', 'Decisión dividida', 'Empate',
];

export function formatearFecha(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', { timeZone: 'UTC' });
}