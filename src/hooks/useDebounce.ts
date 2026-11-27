import { useEffect, useState } from 'react';

export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    // Arranca la cuenta atrás
    const id = setTimeout(() => setDebounced(value), delay);

    // Limpieza: si `value` cambia antes de tiempo (el usuario sigue
    // escribiendo) o el componente se desmonta, cancela la espera anterior
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}