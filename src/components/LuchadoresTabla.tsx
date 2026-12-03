import { useAuth } from '../hooks/useAuth';
import type { Luchador } from '../types';
import { nombreCreador, puedeModificarLuchador } from '../utils/permisos';
import {
  Acciones, Button, EnlaceBoton, Insignia, Tabla, TablaWrapper, Td, Th,
} from './ui';

interface Props {
  luchadores: Luchador[];
  cargando: boolean;
  onBorrar: (luchador: Luchador) => void;
}

export default function LuchadoresTabla({ luchadores, cargando, onBorrar }: Props) {
  const { usuario } = useAuth();

  return (
    <TablaWrapper $cargando={cargando}>
      <Tabla>
        <thead>
          <tr>
            <Th>Nombre</Th>
            <Th>Categoría</Th>
            <Th>País</Th>
            <Th>Récord (V-D-E)</Th>
            <Th>Estado</Th>
            <Th>Creado por</Th>
            <Th>Acciones</Th>
          </tr>
        </thead>
        <tbody>
          {luchadores.map((l) => (
            <tr key={l._id}>
              <Td>
                <strong>{l.nombre}</strong>
                <br />
                <small>“{l.apodo}”</small>
              </Td>
              <Td>{l.categoria}</Td>
              <Td>{l.pais}</Td>
              <Td>
                {l.record.victorias}-{l.record.derrotas}-{l.record.empates}
              </Td>
              <Td>
                <Insignia $ok={l.activo}>{l.activo ? 'Activo' : 'Inactivo'}</Insignia>
              </Td>
              <Td>{nombreCreador(l)}</Td>
              <Td>
                <Acciones>
                  <EnlaceBoton to={`/peleas?luchador=${l._id}`} $variant="secondary">
                    Peleas
                  </EnlaceBoton>
                  {puedeModificarLuchador(l, usuario) && (
                    <>
                      <EnlaceBoton to={`/luchadores/${l._id}/editar`} $variant="secondary">
                        Editar
                      </EnlaceBoton>
                      <Button $variant="danger" onClick={() => onBorrar(l)}>
                        Borrar
                      </Button>
                    </>
                  )}
                </Acciones>
              </Td>
            </tr>
          ))}
        </tbody>
      </Tabla>
    </TablaWrapper>
  );
}