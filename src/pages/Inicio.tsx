import { useAuth } from '../hooks/useAuth';

export default function Inicio() {
  const { usuario } = useAuth();
  return <h1>Bienvenido, {usuario?.nombre}</h1>;
}