import { Cabecera, EnlaceBoton, Numero, Tarjeta, Tarjetas, Titulo } from '../components/ui';
import { useAuth } from '../hooks/useAuth';
import { useTotal } from '../hooks/useTotal';

type Total = ReturnType<typeof useTotal>;
const mostrar = (t: Total) => (t.loading ? '...' : t.error ? '—' : t.total);

export default function Inicio() {
  const { usuario } = useAuth();
  const todos = useTotal('');
  const activos = useTotal('&activo=true');
  const mios = useTotal(usuario ? `&creadoPor=${usuario._id}` : null);

  return (
    <div>
      <Titulo>Bienvenido, {usuario?.nombre}</Titulo>
      <p>Gestiona los luchadores de la organización y sus peleas.</p>

      <Tarjetas>
        <Tarjeta>
          <Numero>{mostrar(todos)}</Numero>
          <span>Luchadores registrados</span>
        </Tarjeta>
        <Tarjeta>
          <Numero>{mostrar(activos)}</Numero>
          <span>Luchadores en activo</span>
        </Tarjeta>
        <Tarjeta>
          <Numero>{mostrar(mios)}</Numero>
          <span>Creados por ti</span>
        </Tarjeta>
      </Tarjetas>

      <Cabecera style={{ justifyContent: 'flex-start' }}>
        <EnlaceBoton to="/luchadores">Ver luchadores</EnlaceBoton>
        <EnlaceBoton to="/luchadores/nuevo" $variant="secondary">
          Nuevo luchador
        </EnlaceBoton>
      </Cabecera>
    </div>
  );
}