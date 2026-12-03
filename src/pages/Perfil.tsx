import styled from '@emotion/styled';
import Avatar from '../components/Avatar';
import { Card, Titulo } from '../components/ui';
import { useAuth } from '../hooks/useAuth';
import { useTotal } from '../hooks/useTotal';
import { formatearFecha } from '../utils/formato';

const Fila = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xl};
  align-items: center;
  flex-wrap: wrap;
`;

const Datos = styled.dl`
  margin: 0;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.lg};

  dt {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textLight};
  }
  dd {
    margin: 0;
  }
`;

export default function Perfil() {
  const { usuario } = useAuth();
  const creados = useTotal(usuario ? `&creadoPor=${usuario._id}` : null);

  if (!usuario) return null;

  return (
    <div>
      <Titulo style={{ marginBottom: 16 }}>Mi perfil</Titulo>
      <Card as="section" style={{ maxWidth: 640 }}>
        <Fila>
          <Avatar nombre={usuario.nombre} src={usuario.avatar} size={96} />
          <Datos>
            <dt>Nombre</dt>
            <dd>{usuario.nombre}</dd>
            <dt>Correo</dt>
            <dd>{usuario.email}</dd>
            <dt>Rol</dt>
            <dd>{usuario.rol === 'admin' ? 'Administrador' : 'Usuario'}</dd>
            {usuario.createdAt && (
              <>
                <dt>Miembro desde</dt>
                <dd>{formatearFecha(usuario.createdAt)}</dd>
              </>
            )}
            <dt>Luchadores creados</dt>
            <dd>
              {creados.loading ? '...' : creados.error ? 'No disponible' : creados.total}
            </dd>
          </Datos>
        </Fila>
      </Card>
    </div>
  );
}