import { useState } from 'react';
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
  // 1. Lo que el usuario escribe (cambia en cada pulsación)
  const [texto, setTexto] = useState('');
  // 2. El término "aplicado": solo cambia 400 ms después de la última pulsación
  const buscar = useDebounce(texto.trim(), 400);

  // Página: se guarda junto al término para el que se eligió. Si el término
  // cambia, la página vuelve a 1 SIN useEffect (es un valor derivado).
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

  function handleBorrar(luchador: Luchador) {
    // Se completa en el Paso 9 (diálogo de confirmación + DELETE)
    console.log('Borrar pendiente:', luchador.nombre);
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

      {error && (
        <FormError role="alert" style={{ marginTop: 16 }}>
          {error} <Button onClick={refetch}>Reintentar</Button>
        </FormError>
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
                onBorrar={handleBorrar}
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