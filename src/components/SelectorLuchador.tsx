import { useState } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { useGet } from '../hooks/useGet';
import type { Luchador, RespuestaListado } from '../types';
import { Ayuda, Buscador, Field, FieldError, Label, Select } from './ui';

interface Props {
  seleccionado: string;
  onElegir: (id: string) => void;
}

export default function SelectorLuchador({ seleccionado, onElegir }: Props) {
  const [texto, setTexto] = useState('');
  const buscar = useDebounce(texto.trim(), 400);

  const params = new URLSearchParams({ limit: '20' });
  if (buscar) params.set('q', buscar);

  const { data, loading, error } = useGet<RespuestaListado<Luchador>>(
    `/luchadores?${params}`
  );
  const opciones = data?.data ?? [];

  const valor = opciones.some((o) => o._id === seleccionado) ? seleccionado : '';

  return (
    <div style={{ maxWidth: 420, marginBottom: 24 }}>
      <Field>
        <Label htmlFor="buscar-luchador">Luchador</Label>
        <Buscador
          id="buscar-luchador"
          type="search"
          placeholder="Escribe para buscar por nombre o apodo..."
          maxLength={60}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <Select
          aria-label="Elegir luchador"
          value={valor}
          onChange={(e) => e.target.value && onElegir(e.target.value)}
        >
          <option value="">— Elige un luchador —</option>
          {opciones.map((l) => (
            <option key={l._id} value={l._id}>
              {l.nombre} ({l.apodo})
            </option>
          ))}
        </Select>
        {loading && <Ayuda>Buscando...</Ayuda>}
        {data && !loading && (
          <Ayuda>
            {opciones.length === 0
              ? 'Ningún luchador coincide con la búsqueda.'
              : `Mostrando ${opciones.length} de ${data.meta.total}. Escribe para afinar.`}
          </Ayuda>
        )}
        {error && <FieldError role="alert">{error}</FieldError>}
      </Field>
    </div>
  );
}