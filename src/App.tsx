import { Route, Routes } from 'react-router-dom';
import RutaPrivada from './components/RutaPrivada';
import Layout from './components/Layout';
import GlobalStyles from './components/GlobalStyles';
import Login from './pages/Login';
import Inicio from './pages/Inicio';
import NotFound from './pages/NotFound';
import Luchadores from './pages/Luchadores';
import LuchadorFormPage from './pages/LuchadorFormPage';
import Peleas from './pages/Peleas';
import PeleaFormPage from './pages/PeleaFormPage';
import Perfil from './pages/Perfil';

export default function App() {
  return (
    <>
      <GlobalStyles />
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<RutaPrivada />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Inicio />} />
            <Route path="/luchadores" element={<Luchadores />} />
            <Route path="/luchadores/nuevo" element={<LuchadorFormPage />} />
            <Route path="/luchadores/:id/editar" element={<LuchadorFormPage />} />
            <Route path="/peleas" element={<h1>Peleas</h1>} />
            <Route path="/luchadores/:luchadorId/peleas/nueva" element={<PeleaFormPage />} />
            <Route path="/luchadores/:luchadorId/peleas/:peleaId/editar" element={<PeleaFormPage />} />
            <Route path="/perfil" element={<h1>Perfil</h1>} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}