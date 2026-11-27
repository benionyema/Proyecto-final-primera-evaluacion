import { NavLink } from 'react-router-dom';
import styled from '@emotion/styled';

const Menu = styled.nav`
  position: fixed;
  top: ${({ theme }) => theme.layout.navbarHeight};
  left: 0;
  bottom: 0;
  width: ${({ theme }) => theme.layout.sidebarWidth};
  background: ${({ theme }) => theme.colors.sidebar};
  padding: ${({ theme }) => theme.spacing.md};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

// NavLink añade la clase "active" automáticamente a la ruta actual
const Enlace = styled(NavLink)`
  color: ${({ theme }) => theme.colors.textOnDark};
  text-decoration: none;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radius.md};

  &:hover {
    background: ${({ theme }) => theme.colors.secondary};
  }

  &.active {
    background: ${({ theme }) => theme.colors.primary};
    font-weight: 700;
  }
`;

export default function Sidebar() {
  return (
    <Menu aria-label="Menú principal">
      <Enlace to="/" end>Inicio</Enlace>
      <Enlace to="/luchadores">Luchadores</Enlace>
      <Enlace to="/peleas">Peleas</Enlace>
    </Menu>
  );
}