import { useNavigate, useParams } from 'react-router-dom';
import PeleaForm from '../components/PeleaForm';
import { Aviso, FormError, Titulo } from '../components/ui';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../hooks/useAuth';
import { useGet } from '../hooks/useGet';
import type { Luchador, Pelea, PeleaInput } from '../types';
import { esAdmin } from '../utils/permisos';

export default function PeleaFormPage() {
  const { luchadorId, peleaId } = useParams<{ luchadorId: string; peleaId: string }>();
  const esEdicion = peleaId !== undefined;

  const navigate = useNavigate();
  const { usuario } = useAuth();
  const { post, put } = useApi();

  const base = `/luchadores/${luchadorId}/peleas`;
  const destino = `/peleas?luchador=${luchadorId}`;

  const luchador = useGet<Luchador>(`/luchadores/${luchadorId}`);
  
  const pelea = useGet<Pelea>(esEdicion ? `${base}/${peleaId}` : null);
  const actual = pelea.data && pelea.data._id === peleaId ? pelea.data : null;

  async function guardar(datos: PeleaInput) {
    if (esEdicion) await put<Pelea>(`${base}/${peleaId}`, datos);
    else await post<Pelea>(base, datos);
    navigate(destino); 
  }

  

  if (!esAdmin(usuario)) {
    return (
      <div>  
        <Aviso>Solo los administradores pueden gestionar peleas.</Aviso>
      </div>
    );
  }

  const error = pelea.error ?? luchador.error;
  if (error) {
    return (
      <div>
        <FormError role="alert">{error}</FormError>
      </div>
    );
  }

  if (esEdicion && !actual) return <p>Cargando pelea...</p>;

  return (
    <div>
      <Titulo style={{ marginBottom: 16 }}>
        {esEdicion ? 'Editar pelea' : 'Nueva pelea'}
        {luchador.data && ` · ${luchador.data.nombre}`}
      </Titulo>
      <PeleaForm
        key={actual?._id ?? 'nueva'}
        inicial={actual ?? undefined}
        textoBoton={esEdicion ? 'Guardar cambios' : 'Crear pelea'}
        cancelarA={destino}
        onSubmit={guardar}
      />
    </div>
  );
}