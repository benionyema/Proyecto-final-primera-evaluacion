import { useState, type FormEvent } from 'react';
import { ApiError } from '../services/api';
import type { Luchador, LuchadorInput } from '../types';
import {
  Ayuda, BotonesForm, Button, Card, EnlaceBoton, Field, FieldError,
  FilaCheck, FormError, Input, Label, Rejilla,
} from './ui';

type CampoForm =
  | 'nombre' | 'apodo' | 'categoria' | 'pais'
  | 'edad' | 'fecha_debut' | 'estilos';
type Errores = Partial<Record<CampoForm, string>>;

interface Valores {
  nombre: string;
  apodo: string;
  categoria: string;
  pais: string;
  edad: string;
  fecha_debut: string; 
  estilos: string;    
  activo: boolean;
}

const VACIO: Valores = {
  nombre: '', apodo: '', categoria: '', pais: '',
  edad: '', fecha_debut: '', estilos: '', activo: true,
};

function desdeLuchador(l: Luchador): Valores {
  return {
    nombre: l.nombre,
    apodo: l.apodo,
    categoria: l.categoria,
    pais: l.pais,
    edad: String(l.edad),
    fecha_debut: l.fecha_debut.slice(0, 10),
    estilos: l.estilos.join(', '),
    activo: l.activo,
  };
}

function listaEstilos(texto: string): string[] {
  return [...new Set(texto.split(',').map((e) => e.trim()).filter(Boolean))];
}

const hoy = () => new Date().toISOString().slice(0, 10);

// Validación en el cliente: función pura, sin useEffect (mismas reglas que el backend)
function validar(v: Valores): Errores {
  const e: Errores = {};

  const nombre = v.nombre.trim();
  if (!nombre) e.nombre = 'El nombre es obligatorio';
  else if (nombre.length < 2 || nombre.length > 60)
    e.nombre = 'Debe tener entre 2 y 60 caracteres';
  else if (!/^[\p{L}\s.'-]+$/u.test(nombre))
    e.nombre = 'Solo letras, espacios, puntos, apóstrofos y guiones';

  const apodo = v.apodo.trim();
  if (!apodo) e.apodo = 'El apodo es obligatorio';
  else if (apodo.length < 2 || apodo.length > 40)
    e.apodo = 'Debe tener entre 2 y 40 caracteres';

  const categoria = v.categoria.trim();
  if (!categoria) e.categoria = 'La categoría es obligatoria';
  else if (categoria.length > 40) e.categoria = 'Máximo 40 caracteres';

  const pais = v.pais.trim();
  if (!pais) e.pais = 'El país es obligatorio';
  else if (pais.length < 2 || pais.length > 60)
    e.pais = 'Debe tener entre 2 y 60 caracteres';

  const edad = Number(v.edad);
  if (v.edad.trim() === '') e.edad = 'La edad es obligatoria';
  else if (!Number.isInteger(edad) || edad < 16 || edad > 80)
    e.edad = 'Debe ser un número entero entre 16 y 80';

  if (!v.fecha_debut) e.fecha_debut = 'La fecha de debut es obligatoria';
  else if (v.fecha_debut > hoy()) e.fecha_debut = 'No puede ser una fecha futura';

  const estilos = listaEstilos(v.estilos);
  if (estilos.length > 10) e.estilos = 'Máximo 10 estilos';
  else if (estilos.some((s) => s.length > 30))
    e.estilos = 'Cada estilo admite como máximo 30 caracteres';

  return e;
}

function aDatos(v: Valores): LuchadorInput {
  return {
    nombre: v.nombre.trim(),
    apodo: v.apodo.trim(),
    categoria: v.categoria.trim(),
    pais: v.pais.trim(),
    edad: Number(v.edad),
    fecha_debut: v.fecha_debut,
    estilos: listaEstilos(v.estilos),
    activo: v.activo,
  };
}

const CAMPOS: CampoForm[] = [
  'nombre', 'apodo', 'categoria', 'pais', 'edad', 'fecha_debut', 'estilos',
];

interface Props {
  inicial?: Luchador;
  textoBoton: string;
  onSubmit: (datos: LuchadorInput) => Promise<void>;
}

export default function LuchadorForm({ inicial, textoBoton, onSubmit }: Props) {
  const [valores, setValores] = useState<Valores>(
    inicial ? desdeLuchador(inicial) : VACIO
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
      await onSubmit(aDatos(valores));
    } catch (error) {
      if (error instanceof ApiError && error.errores.length > 0) {
        // Errores de validación del servidor, cada uno bajo su campo
        const porCampo: Errores = {};
        const sueltos: string[] = [];
        for (const { campo, mensaje } of error.errores) {
          if ((CAMPOS as string[]).includes(campo)) porCampo[campo as CampoForm] = mensaje;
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

  // Campo de texto reutilizable dentro de este formulario
  const campoTexto = (
    campo: CampoForm,
    etiqueta: string,
    props: { type?: string; max?: string; ayuda?: string } = {}
  ) => (
    <Field>
      <Label htmlFor={campo}>{etiqueta}</Label>
      <Input
        id={campo}
        type={props.type ?? 'text'}
        max={props.max}
        value={valores[campo]}
        onChange={(e) => cambiar(campo, e.target.value)}
        $invalid={Boolean(errores[campo])}
      />
      {props.ayuda && <Ayuda>{props.ayuda}</Ayuda>}
      {errores[campo] && <FieldError role="alert">{errores[campo]}</FieldError>}
    </Field>
  );

  return (
    <Card as="section">
      <form onSubmit={handleSubmit} noValidate>
        {errorGeneral && <FormError role="alert">{errorGeneral}</FormError>}

        <Rejilla>
          {campoTexto('nombre', 'Nombre *')}
          {campoTexto('apodo', 'Apodo *')}
          {campoTexto('categoria', 'Categoría *', { ayuda: 'Ej.: Peso ligero' })}
          {campoTexto('pais', 'País *')}
          {campoTexto('edad', 'Edad *', { type: 'number' })}
          {campoTexto('fecha_debut', 'Fecha de debut *', { type: 'date', max: hoy() })}
        </Rejilla>

        {campoTexto('estilos', 'Estilos', {
          ayuda: 'Separados por comas. Ej.: Boxeo, Muay Thai',
        })}

        <FilaCheck>
          <input
            type="checkbox"
            checked={valores.activo}
            onChange={(e) => cambiar('activo', e.target.checked)}
          />
          Luchador en activo
        </FilaCheck>

        <BotonesForm>
          <EnlaceBoton to="/luchadores" $variant="secondary">Cancelar</EnlaceBoton>
          <Button type="submit" disabled={enviando}>
            {enviando ? 'Guardando...' : textoBoton}
          </Button>
        </BotonesForm>
      </form>
    </Card>
  );
}