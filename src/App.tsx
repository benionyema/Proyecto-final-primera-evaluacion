import { Route, Routes } from 'react-router-dom';
import RutaPrivada from './components/RutaPrivada';
import Layout from './components/Layout';
import GlobalStyles from './components/GlobalStyles';
import Login from './pages/Login';
import Inicio from './pages/Inicio';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <>
      <GlobalStyles />
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<RutaPrivada />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Inicio />} />
            <Route path="/luchadores" element={<h1>Luchadores</h1>} />
            <Route path="/peleas" element={<h1>Peleas</h1>} />
            <Route path="/perfil" element={<h1>Perfil</h1>} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}