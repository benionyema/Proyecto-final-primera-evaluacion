// src/types/index.ts

export type ResultadoPelea = 'Victoria' | 'Derrota' | 'Empate';

export interface Pelea {
  _id: string;
  rival: string;
  resultado: ResultadoPelea;
  metodo: string;
  fecha: string;
}

export interface RecordLuchador {
  victorias: number;
  derrotas: number;
  empates: number;
  ko: number;
}

export interface Luchador {
  _id: string;
  nombre: string;
  apodo: string;
  activo: boolean;
  edad: number;
  categoria: string;
  pais: string;
  fecha_debut: string;
  estilos: string[];
  record: RecordLuchador;
  peleas: Pelea[];
  createdAt: string;
  updatedAt: string;
  creadoPor?: CreadorRef | string | null;
}

export type LuchadorInput = Omit<
  Luchador,
  '_id' | 'createdAt' | 'updatedAt' | 'peleas' | 'creadoPor' | 'record'
>;

export type PeleaInput = Omit<Pelea, '_id'>;

export interface Usuario {
  _id: string;
  nombre: string;
  email: string;
  avatar?: string;
  rol: 'user' | 'admin';
  createdAt?: string;

}

export interface CreadorRef {
  _id: string;
  nombre: string;
}

export interface LoginResponse {
  token: string;
  usuario: Usuario;
}

export interface MetaPaginacion {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}

export interface RespuestaListado<T> {
  meta: MetaPaginacion;
  data: T[];
}