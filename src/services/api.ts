// src/services/api.ts

const API_URL: string =
  import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export interface ErrorCampo {
  campo: string;
  mensaje: string;
}

export class ApiError extends Error {
  status: number;
  errores: ErrorCampo[];

  constructor(message: string, status: number, errores: ErrorCampo[] = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errores = errores;
  }
}

export function esAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

type Metodo = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface Opciones {
  method?: Metodo;
  body?: unknown;
  token?: string | null;
  signal?: AbortSignal;
}

export interface RespuestaConCabeceras<T> {
  datos: T;
  total: number | null;
}

async function peticion(
  path: string,
  { method = 'GET', body, token, signal }: Opciones
): Promise<Response> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers['Authorization'] = `Bearer ${token}`;

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (error) {
    if (esAbortError(error)) throw error;
    throw new ApiError('No se pudo conectar con el servidor', 0);
  }

  if (!response.ok) {
    let mensaje = `Error ${response.status}`;
    let errores: ErrorCampo[] = [];
    try {
      const data = await response.json();
      mensaje = data.msg ?? mensaje;
      if (Array.isArray(data.errores)) errores = data.errores;
    } catch {
    }
    throw new ApiError(mensaje, response.status, errores);
  }

  return response;
}

export async function apiFetch<T>(
  path: string,
  opciones: Opciones = {}
): Promise<T> {
  const response = await peticion(path, opciones);
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export async function apiFetchConTotal<T>(
  path: string,
  opciones: Opciones = {}
): Promise<RespuestaConCabeceras<T>> {
  const response = await peticion(path, opciones);
  const cabecera = response.headers.get('X-Total-Count');
  return {
    datos: (await response.json()) as T,
    total: cabecera !== null ? Number(cabecera) : null,
  };
}