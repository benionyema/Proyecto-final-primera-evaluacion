import { useGet } from './useGet';
import type { Luchador, RespuestaListado } from '../types';

export function useTotal(filtros: string | null) {
  const { data, loading, error } = useGet<RespuestaListado<Luchador>>(
    filtros === null ? null : `/luchadores?limit=1${filtros}`
  );
  return { total: data?.meta.total ?? null, loading, error };
}