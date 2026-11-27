import { useCallback, useState } from 'react';
import { ApiError, apiFetch } from '../services/api';
import { useAuth } from './useAuth';

type Metodo = 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export function useApi() {
  const { token, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const request = useCallback(
    async <T>(path: string, method: Metodo, body?: unknown): Promise<T> => {
      setLoading(true);
      setError(null);
      try {
        return await apiFetch<T>(path, { method, body, token });
      } catch (err) {
        const apiError =
          err instanceof ApiError ? err : new ApiError('Error inesperado', 0);
        if (apiError.status === 401) logout();
        setError(apiError);
        throw apiError; // el componente decide qué mostrar (por campo, etc.)
      } finally {
        setLoading(false);
      }
    },
    [token, logout]
  );

  const post = useCallback(
    <T>(path: string, body: unknown) => request<T>(path, 'POST', body),
    [request]
  );
  const put = useCallback(
    <T>(path: string, body: unknown) => request<T>(path, 'PUT', body),
    [request]
  );
  const del = useCallback(
    (path: string) => request<void>(path, 'DELETE'),
    [request]
  );

  return { post, put, del, loading, error };
}