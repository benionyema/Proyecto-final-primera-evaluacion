import { useCallback, useState } from 'react';
import { useApi } from '../hooks/useApi';
import { useDebounce } from '../hooks/useDebounce';
import { useGet } from '../hooks/useGet';
import LuchadoresTabla from '../components/LuchadoresTabla';
import type { Luchador, RespuestaListado } from '../types';
import {
  Aviso, Buscador, Button, Cabecera, Contador, EnlaceBoton, FormError,
  Paginacion, Titulo,
} from '../components/ui';

const POR_PAGINA = 10;

export default function Luchadores() {
  const [texto, setTexto] = useState('');
  const buscar = useDebounce(texto.trim(), 400);

  const [paginaElegida, setPaginaElegida] = useState({ termino: '', numero: 1 });
  const pagina = paginaElegida.termino === buscar ? paginaElegida.numero : 1;

  const params = new URLSearchParams({
    page: String(pagina),
    limit: String(POR_PAGINA),
  });
  if (buscar) params.set('q', buscar);

  const { data, loading, error, refetch } = useGet<RespuestaListado<Luchador>>(
    `/luchadores?${params}`
  );

  function irAPagina(numero: number) {
    setPaginaElegida({ termino: buscar, numero });
  }

  const { del } = useApi();
  const [errorBorrado, setErrorBorrado] = useState<string | null>(null);

  async function borrar(luchador: Luchador) {
    setErrorBorrado(null);
    try {
      await del(`/luchadores/${luchador._id}`);
      if (luchadores.length === 1 && pagina > 1) irAPagina(pagina - 1);
      else refetch();
    } catch (err) {
      setErrorBorrado(err instanceof Error ? err.message : 'No se pudo eliminar');
    }
  }

  const hayBusqueda = buscar !== '';
  const luchadores = data?.data ?? [];

  return (
    <div>
      <Cabecera>
        <Titulo>Luchadores</Titulo>
        <EnlaceBoton to="/luchadores/nuevo">Nuevo luchador</EnlaceBoton>
      </Cabecera>

      <Buscador
        type="search"
        placeholder="Buscar por nombre o apodo..."
        aria-label="Buscar luchadores"
        maxLength={60}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      {errorBorrado && (
        <FormError role="alert">{errorBorrado}</FormError>
      )}

      {data === null && loading && <p>Cargando luchadores...</p>}

      {data && !error && (
        <>
          <Contador role="status" style={{ marginTop: 16 }}>
            Mostrando {luchadores.length} de {data.meta.total} luchadores
          </Contador>

          {data.meta.total === 0 ? (
            <Aviso>
              {hayBusqueda
                ? `No se encontraron luchadores para «${buscar}».`
                : 'Todavía no hay luchadores. ¡Crea el primero!'}
            </Aviso>
          ) : (
            <>
              <LuchadoresTabla
                luchadores={luchadores}
                cargando={loading}
                onBorrar={borrar}
              />
              <Paginacion>
                <Button
                  $variant="secondary"
                  disabled={!data.meta.hasPrev || loading}
                  onClick={() => irAPagina(pagina - 1)}
                >
                  Anterior
                </Button>
                <span>
                  Página {data.meta.page} de {data.meta.totalPages}
                </span>
                <Button
                  $variant="secondary"
                  disabled={!data.meta.hasNext || loading}
                  onClick={() => irAPagina(pagina + 1)}
                >
                  Siguiente
                </Button>
              </Paginacion>
            </>
          )}
        </>
      )}
      
    </div>
  );
}