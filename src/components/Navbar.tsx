import { Link, useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';
import { useAuth } from '../hooks/useAuth';
import Avatar from './Avatar';
import { Button } from './ui';

const Barra = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: ${({ theme }) => theme.layout.navbarHeight};
  background: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.textOnDark};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 ${({ theme }) => theme.spacing.lg};
  z-index: 10;
`;

const Logo = styled(Link)`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.4rem;
  font-weight: 800;
  text-decoration: none;
`;

const Derecha = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
`;

const EnlacePerfil = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.textOnDark};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <Barra>
      <Logo to="/">UFC Manager</Logo>

      {usuario && (
        <Derecha>
          <EnlacePerfil to="/perfil" aria-label="Ir a mi perfil">
            <Avatar nombre={usuario.nombre} src={usuario.avatar} />
            <span>{usuario.nombre}</span>
          </EnlacePerfil>
          <Button $variant="primary" onClick={handleLogout}>
            Cerrar sesión
          </Button>
        </Derecha>
      )}
    </Barra>
  );
}