import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function RutaPrivada() {
  const { estaAutenticado, comprobandoSesion } = useAuth();
  const location = useLocation();

  if (comprobandoSesion) {
    return <p style={{ padding: 24 }}>Comprobando sesión...</p>;
  }

  if (!estaAutenticado) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}