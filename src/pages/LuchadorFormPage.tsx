import { useNavigate, useParams } from 'react-router-dom';
import LuchadorForm from '../components/LuchadorForm';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../hooks/useAuth';
import { useGet } from '../hooks/useGet';
import type { Luchador, LuchadorInput } from '../types';
import { puedeModificarLuchador } from '../utils/permisos';
import { Aviso, EnlaceVolver, FormError, Titulo } from '../components/ui';

export default function LuchadorFormPage() {
  const { id } = useParams<{ id: string }>();
  const esEdicion = id !== undefined;

  const navigate = useNavigate();
  const { usuario } = useAuth();
  const { post, put } = useApi();

  // Con path = null no se hace ninguna petición (modo "crear").
  // Si cambia `id` en la URL, `path` cambia y useGet vuelve a cargar solo.
  const { data, loading, error } = useGet<Luchador>(
    esEdicion ? `/luchadores/${id}` : null
  );

  // Mientras llega el luchador nuevo, `data` aún puede ser el anterior
  const luchador = data && data._id === id ? data : null;

  // Se ejecuta desde el evento de envío del formulario, no desde un efecto
  async function guardar(datos: LuchadorInput) {
    if (esEdicion) await put<Luchador>(`/luchadores/${id}`, datos);
    else await post<Luchador>('/luchadores', datos);
    navigate('/luchadores'); // solo llegamos aquí si el servidor dijo OK
  }

  const volver = <EnlaceVolver to="/luchadores">← Volver al listado</EnlaceVolver>;

  if (esEdicion && error) {
    return (
      <div>
        {volver}
        <FormError role="alert">{error}</FormError>
      </div>
    );
  }

  if (esEdicion && !luchador) return <p>Cargando luchador...</p>;

  if (luchador && !puedeModificarLuchador(luchador, usuario)) {
    return (
      <div>
        {volver}
        <Aviso>No tienes permiso para editar este luchador.</Aviso>
      </div>
    );
  }

  return (
    <div>
      {volver}
      <Titulo style={{ marginBottom: 16 }}>
        {esEdicion ? 'Editar luchador' : 'Nuevo luchador'}
      </Titulo>
      {/* key: si cambia el luchador, el formulario se recrea con los datos nuevos */}
      <LuchadorForm
        key={luchador?._id ?? 'nuevo'}
        inicial={luchador ?? undefined}
        textoBoton={esEdicion ? 'Guardar cambios' : 'Crear luchador'}
        onSubmit={guardar}
      />
    </div>
  );
}