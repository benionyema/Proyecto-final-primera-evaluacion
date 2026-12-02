import { useEffect } from 'react';
import { BotonesForm, Button, FormError, Modal, Overlay } from './ui';

interface Props {
  titulo: string;
  mensaje: string;
  textoConfirmar?: string;
  cargando?: boolean;
  error?: string | null;
  onConfirmar: () => void;
  onCancelar: () => void;
}

export default function ConfirmDialog({
  titulo, mensaje, textoConfirmar = 'Eliminar',
  cargando = false, error, onConfirmar, onCancelar,
}: Props) {
  useEffect(() => {
    function alPulsar(e: KeyboardEvent) {
      if (e.key === 'Escape' && !cargando) onCancelar();
    }
    document.addEventListener('keydown', alPulsar);
    return () => document.removeEventListener('keydown', alPulsar);
  }, [onCancelar, cargando]);

  return (
    <Overlay onClick={() => !cargando && onCancelar()}>
      <Modal
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialogo-titulo"
        onClick={(e) => e.stopPropagation()} 
      >
        <h2 id="dialogo-titulo" style={{ marginTop: 0 }}>{titulo}</h2>
        <p>{mensaje}</p>
        {error && <FormError role="alert">{error}</FormError>}
        <BotonesForm>
          {/* autoFocus en Cancelar: Enter no borra por accidente */}
          <Button $variant="secondary" onClick={onCancelar} disabled={cargando} autoFocus>
            Cancelar
          </Button>
          <Button $variant="danger" onClick={onConfirmar} disabled={cargando}>
            {cargando ? 'Eliminando...' : textoConfirmar}
          </Button>
        </BotonesForm>
      </Modal>
    </Overlay>
  );
}