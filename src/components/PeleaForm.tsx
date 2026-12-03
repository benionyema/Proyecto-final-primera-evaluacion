import { useState, type FormEvent } from 'react';
import { ApiError } from '../services/api';
import type { Pelea, PeleaInput, ResultadoPelea } from '../types';
import { METODOS_COMUNES, RESULTADOS } from '../utils/formato';
import {
  BotonesForm, Button, Card, EnlaceBoton, Field, FieldError, FormError,
  Input, Label, Select,
} from './ui';

type Campo = 'rival' | 'resultado' | 'metodo' | 'fecha';
type Errores = Partial<Record<Campo, string>>;

interface Valores {
  rival: string;
  resultado: ResultadoPelea | '';
  metodo: string;
  fecha: string; // AAAA-MM-DD
}

const VACIO: Valores = { rival: '', resultado: '', metodo: '', fecha: '' };

function validar(v: Valores): Errores {
  const e: Errores = {};
  const rival = v.rival.trim();
  if (!rival) e.rival = 'El rival es obligatorio';
  else if (rival.length > 60) e.rival = 'Máximo 60 caracteres';

  if (!v.resultado) e.resultado = 'Elige un resultado';

  const metodo = v.metodo.trim();
  if (!metodo) e.metodo = 'El método es obligatorio';
  else if (metodo.length > 40) e.metodo = 'Máximo 40 caracteres';

  if (!v.fecha) e.fecha = 'La fecha es obligatoria';
  else if (Number.isNaN(Date.parse(v.fecha))) e.fecha = 'La fecha no es válida';
  return e;
}

interface Props {
  inicial?: Pelea;
  textoBoton: string;
  cancelarA: string;
  onSubmit: (datos: PeleaInput) => Promise<void>;
}

export default function PeleaForm({ inicial, textoBoton, cancelarA, onSubmit }: Props) {
  const [valores, setValores] = useState<Valores>(
    inicial
      ? {
          rival: inicial.rival,
          resultado: inicial.resultado,
          metodo: inicial.metodo,
          fecha: inicial.fecha.slice(0, 10),
        }
      : VACIO
  );
  const [errores, setErrores] = useState<Errores>({});
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  function cambiar<K extends keyof Valores>(campo: K, valor: Valores[K]) {
    setValores((actual) => ({ ...actual, [campo]: valor }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enviando) return;

    const erroresCliente = validar(valores);
    setErrores(erroresCliente);
    setErrorGeneral(null);
    if (Object.keys(erroresCliente).length > 0) return;

    setEnviando(true);
    try {
      await onSubmit({
        rival: valores.rival.trim(),
        resultado: valores.resultado as ResultadoPelea,
        metodo: valores.metodo.trim(),
        fecha: valores.fecha,
      });
    } catch (error) {
      if (error instanceof ApiError && error.errores.length > 0) {
        const porCampo: Errores = {};
        const sueltos: string[] = [];
        for (const { campo, mensaje } of error.errores) {
          if (['rival', 'resultado', 'metodo', 'fecha'].includes(campo))
            porCampo[campo as Campo] = mensaje;
          else sueltos.push(mensaje);
        }
        setErrores(porCampo);
        if (sueltos.length > 0) setErrorGeneral(sueltos.join('. '));
      } else {
        setErrorGeneral(error instanceof Error ? error.message : 'Error inesperado');
      }
    } finally {
      setEnviando(false);
    }
  }

  return (
    <Card as="section" style={{ maxWidth: 520 }}>
      <form onSubmit={handleSubmit} noValidate>
        {errorGeneral && <FormError role="alert">{errorGeneral}</FormError>}

        <Field>
          <Label htmlFor="rival">Rival *</Label>
          <Input
            id="rival"
            value={valores.rival}
            onChange={(e) => cambiar('rival', e.target.value)}
            $invalid={Boolean(errores.rival)}
          />
          {errores.rival && <FieldError role="alert">{errores.rival}</FieldError>}
        </Field>

        <Field>
          <Label htmlFor="resultado">Resultado *</Label>
          <Select
            id="resultado"
            value={valores.resultado}
            onChange={(e) => cambiar('resultado', e.target.value as ResultadoPelea | '')}
            $invalid={Boolean(errores.resultado)}
          >
            <option value="">— Elige —</option>
            {RESULTADOS.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </Select>
          {errores.resultado && <FieldError role="alert">{errores.resultado}</FieldError>}
        </Field>

        <Field>
          <Label htmlFor="metodo">Método *</Label>
          <Input
            id="metodo"
            list="metodos"
            value={valores.metodo}
            onChange={(e) => cambiar('metodo', e.target.value)}
            $invalid={Boolean(errores.metodo)}
          />
          <datalist id="metodos">
            {METODOS_COMUNES.map((m) => <option key={m} value={m} />)}
          </datalist>
          {errores.metodo && <FieldError role="alert">{errores.metodo}</FieldError>}
        </Field>

        <Field>
          <Label htmlFor="fecha">Fecha *</Label>
          <Input
            id="fecha"
            type="date"
            value={valores.fecha}
            onChange={(e) => cambiar('fecha', e.target.value)}
            $invalid={Boolean(errores.fecha)}
          />
          {errores.fecha && <FieldError role="alert">{errores.fecha}</FieldError>}
        </Field>

        <BotonesForm>
          <EnlaceBoton to={cancelarA} $variant="secondary">Cancelar</EnlaceBoton>
          <Button type="submit" disabled={enviando}>
            {enviando ? 'Guardando...' : textoBoton}
          </Button>
        </BotonesForm>
      </form>
    </Card>
  );
}