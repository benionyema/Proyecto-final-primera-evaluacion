import { useCallback, useEffect, useState } from 'react';
import { ApiError, apiFetch, esAbortError } from '../services/api';
import { useAuth } from './useAuth';

interface EstadoGet<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/** path = null desactiva la petición (por ejemplo, formulario de creación) */
export function useGet<T>(path: string | null): EstadoGet<T> {
  const { token, logout } = useAuth();
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(path !== null);
  const [error, setError] = useState<string | null>(null);
  const [version, setVersion] = useState(0); // subirlo fuerza una nueva carga

  useEffect(() => {
    if (path === null) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    apiFetch<T>(path, { token, signal: controller.signal })
      .then(setData)
      .catch((err) => {
        if (esAbortError(err)) return; // cancelada a propósito: no es un fallo

        // Sesión caducada o cerrada: salimos. RutaPrivada redirige al login
        if (err instanceof ApiError && err.status === 401 && token) {
          logout();
          return;
        }
        setError(err instanceof ApiError ? err.message : 'Error inesperado');
      })
      .finally(() => {
        // Una petición cancelada no debe tocar el estado
        if (!controller.signal.aborted) setLoading(false);
      });

    // Limpieza: al cambiar `path` o desmontar, cancelamos la petición en curso
    return () => controller.abort();
  }, [path, token, logout, version]);

  const refetch = useCallback(() => setVersion((v) => v + 1), []);

  return { data, loading, error, refetch };
}