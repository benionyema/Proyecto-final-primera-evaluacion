import styled from '@emotion/styled';
import { Link } from 'react-router-dom';
import type { Theme } from '@emotion/react';

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

export const Label = styled.label`
  font-weight: 600;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.text};
`;

export const Input = styled.input<{ $invalid?: boolean }>`
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border: 1px solid
    ${({ theme, $invalid }) =>
      $invalid ? theme.colors.danger : theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  font-size: 1rem;

  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 0;
  }
`;

export const FieldError = styled.span`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.85rem;
`;

export const FormError = styled.div`
  background: #fef2f2;
  color: ${({ theme }) => theme.colors.danger};
  border: 1px solid ${({ theme }) => theme.colors.danger};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-size: 0.9rem;
`;

type Variante = 'primary' | 'secondary' | 'danger';

export const Button = styled.button<{ $variant?: Variante }>`
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border: none;
  border-radius: ${({ theme }) => theme.radius.md};
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textOnDark};
  background: ${({ theme, $variant = 'primary' }) =>
    $variant === 'danger'
      ? theme.colors.danger
      : $variant === 'secondary'
        ? theme.colors.secondary
        : theme.colors.primary};

  &:hover:not(:disabled) {
    filter: brightness(0.9);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

// ── Cabecera de página ──
export const Cabecera = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const Titulo = styled.h1`
  margin: 0;
`;

export const Buscador = styled(Input)`
  width: 100%;
  max-width: 360px;
`;

// ── Botón que es un enlace (navega sin recargar) ──
const colorVariante = (theme: Theme, variante: Variante) =>
  variante === 'danger'
    ? theme.colors.danger
    : variante === 'secondary'
      ? theme.colors.secondary
      : theme.colors.primary;

export const EnlaceBoton = styled(Link, {
  // No pasamos las props con "$" al <a> del DOM
  shouldForwardProp: (prop) => !prop.startsWith('$'),
})<{ $variant?: Variante }>`
  display: inline-block;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radius.md};
  font-weight: 600;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.textOnDark};
  background: ${({ theme, $variant = 'primary' }) =>
    colorVariante(theme, $variant)};

  &:hover {
    filter: brightness(0.9);
  }
`;

// ── Tabla ──
export const TablaWrapper = styled.div<{ $cargando?: boolean }>`
  overflow-x: auto; /* en pantallas estrechas la tabla scrollea, no la página */
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  opacity: ${({ $cargando }) => ($cargando ? 0.6 : 1)};
  transition: opacity 0.15s;
`;

export const Tabla = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const Th = styled.th`
  text-align: left;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.background};
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textLight};
  white-space: nowrap;
`;

export const Td = styled.td`
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Acciones = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const Insignia = styled.span<{ $ok: boolean }>`
  padding: 2px ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textOnDark};
  background: ${({ theme, $ok }) =>
    $ok ? theme.colors.success : theme.colors.textLight};
`;

// ── Mensajes de estado (vacío, sin resultados) ──
export const Aviso = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.textLight};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

export const Contador = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.textLight};
`;

export const Paginacion = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.md};
`;