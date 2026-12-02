import styled from '@emotion/styled';
import { Card, EnlaceBoton } from '../components/ui';

const Pagina = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.md};
`;

const Codigo = styled.h1`
  margin: 0;
  font-size: 4rem;
  color: ${({ theme }) => theme.colors.primary};
`;

export default function NotFound() {
  return (
    <Pagina>
      <Card style={{ textAlign: 'center', maxWidth: 420 }}>
        <Codigo>404</Codigo>
        <p>La página que buscas no existe.</p>
        <EnlaceBoton to="/">Volver al inicio</EnlaceBoton>
      </Card>
    </Pagina>
  );
}