import { useCallback, useState } from 'react';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../hooks/useAuth';
import { useGet } from '../hooks/useGet';
import type { Luchador, Pelea } from '../types';
import { formatearFecha } from '../utils/formato';
import { esAdmin } from '../utils/permisos';
import {
  Acciones, Aviso, Buscador, Button, Cabecera, Contador, EnlaceBoton,
  FormError, InsigniaResultado, Tabla, TablaWrapper, Td, Th, Titulo,
} from './ui';

export default function PeleasDeLuchador({ luchadorId }: { luchadorId: string }) {
  const { usuario } = useAuth();
  const admin = esAdmin(usuario);
  const { del, loading: borrando } = useApi();

  const luchador = useGet<Luchador>(`/luchadores/${luchadorId}`);
  const peleas = useGet<Pelea[]>(`/luchadores/${luchadorId}/peleas`);

  const [texto, setTexto] = useState('');

  const [errorBorrado, setErrorBorrado] = useState<string | null>(null);

  async function borrar(pelea: Pelea) {
    setErrorBorrado(null);
    try {
      await del(`/luchadores/${luchadorId}/peleas/${pelea._id}`);
      peleas.refetch();
      luchador.refetch();
    } catch (err) {
      setErrorBorrado(err instanceof Error ? err.message : 'No se pudo eliminar');
    }
  }


  const todas = peleas.data ?? [];
  const termino = texto.trim().toLowerCase();
  const visibles = [...todas]
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .filter((p) => !termino || p.rival.toLowerCase().includes(termino));

  const l = luchador.data;

  return (
    <div>
      <Cabecera>
        <div>
          <Titulo>Peleas de {l ? l.nombre : '...'}</Titulo>
          {l && (
            <p style={{ margin: '4px 0 0' }}>
              Récord: {l.record.victorias}V - {l.record.derrotas}D - {l.record.empates}E
              {' · '}{l.record.ko} KO
            </p>
          )}
        </div>
        {admin && (
          <EnlaceBoton to={`/luchadores/${luchadorId}/peleas/nueva`}>
            Nueva pelea
          </EnlaceBoton>
        )}
      </Cabecera>

      {!admin && (
        <p style={{ color: 'gray' }}>
          Solo los administradores pueden crear, editar o borrar peleas.
        </p>
      )}

      {(peleas.error || luchador.error) && (
        <FormError role="alert">
          {peleas.error ?? luchador.error}{' '}
          <Button onClick={peleas.refetch}>Reintentar</Button>
        </FormError>
      )}

      {errorBorrado && <FormError role="alert">{errorBorrado}</FormError>}

      {peleas.data === null && peleas.loading && <p>Cargando peleas...</p>}

      {peleas.data && (
        <>
          <Buscador
            type="search"
            placeholder="Filtrar por rival..."
            aria-label="Filtrar peleas por rival"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            style={{ marginBottom: 16 }}
          />
          <Contador role="status">
            Mostrando {visibles.length} de {todas.length} peleas
          </Contador>

          {todas.length === 0 ? (
            <Aviso>Este luchador todavía no tiene peleas registradas.</Aviso>
          ) : visibles.length === 0 ? (
            <Aviso>Ninguna pelea coincide con «{texto.trim()}».</Aviso>
          ) : (
            <TablaWrapper $cargando={peleas.loading}>
              <Tabla>
                <thead>
                  <tr>
                    <Th>Fecha</Th>
                    <Th>Rival</Th>
                    <Th>Resultado</Th>
                    <Th>Método</Th>
                    {admin && <Th>Acciones</Th>}
                  </tr>
                </thead>
                <tbody>
                  {visibles.map((p) => (
                    <tr key={p._id}>
                      <Td>{formatearFecha(p.fecha)}</Td>
                      <Td><strong>{p.rival}</strong></Td>
                      <Td>
                        <InsigniaResultado $tipo={p.resultado}>
                          {p.resultado}
                        </InsigniaResultado>
                      </Td>
                      <Td>{p.metodo}</Td>
                      {admin && (
                        <Td>
                          <Acciones>
                            <EnlaceBoton
                              to={`/luchadores/${luchadorId}/peleas/${p._id}/editar`}
                              $variant="secondary"
                            >
                              Editar
                            </EnlaceBoton>
                            <Button $variant="danger" disabled={borrando} onClick={() => borrar(p)}>
                              Borrar
                            </Button>
                          </Acciones>
                        </Td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </Tabla>
            </TablaWrapper>
          )}
        </>
      )}

    </div>
  );
}