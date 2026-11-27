import styled from '@emotion/styled';

const Circulo = styled.div<{ $size: number }>`
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: ${({ theme }) => theme.radius.round};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.textOnDark};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: ${({ $size }) => $size * 0.4}px;
  overflow: hidden;
  flex-shrink: 0;
`;

const Imagen = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

interface Props {
  nombre: string;
  src?: string;
  size?: number;
}

export default function Avatar({ nombre, src, size = 36 }: Props) {
  const iniciales = nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0].toUpperCase())
    .join('');

  return (
    <Circulo $size={size} aria-hidden="true">
      {src ? <Imagen src={src} alt="" /> : iniciales}
    </Circulo>
  );
}