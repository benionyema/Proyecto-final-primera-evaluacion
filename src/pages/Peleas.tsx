import { useSearchParams } from 'react-router-dom';
import PeleasDeLuchador from '../components/PeleasDeLuchador';
import SelectorLuchador from '../components/SelectorLuchador';
import { Aviso, Titulo } from '../components/ui';

export default function Peleas() {
  const [params, setParams] = useSearchParams();
  const luchadorId = params.get('luchador');

  return (
    <div>
      <Titulo style={{ marginBottom: 16 }}>Peleas</Titulo>

      <SelectorLuchador
        seleccionado={luchadorId ?? ''}
        onElegir={(id) => setParams({ luchador: id })}
      />

      {luchadorId ? (
        <PeleasDeLuchador key={luchadorId} luchadorId={luchadorId} />
      ) : (
        <Aviso>Elige un luchador para ver sus peleas.</Aviso>
      )}
    </div>
  );
}