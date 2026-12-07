import { useEffect, useRef, useState } from 'react';

const ENFOCABLES = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Comportamiento accesible de un diálogo modal: lleva el foco adentro, lo mantiene ahí con Tab,
 * cierra con Escape y devuelve el foco al elemento que lo abrió.
 */
export function useDialogo<T extends HTMLElement>(cerrar: () => void) {
  const ref = useRef<T>(null);
  const cerrarRef = useRef(cerrar);
  cerrarRef.current = cerrar;
  // Se captura al renderizar por primera vez, antes de que el foco entre al diálogo
  const [previo] = useState(() => document.activeElement as HTMLElement | null);

  useEffect(() => {
    const el = ref.current;
    if (el && !el.contains(document.activeElement)) {
      const primero = el.querySelector<HTMLElement>('[autofocus]') ?? el.querySelector<HTMLElement>(ENFOCABLES);
      (primero ?? el).focus();
    }
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        cerrarRef.current();
        return;
      }
      if (e.key !== 'Tab' || !ref.current) return;
      const items = [...ref.current.querySelectorAll<HTMLElement>(ENFOCABLES)].filter((n) => n.offsetParent !== null);
      if (!items.length) return;
      const a = items[0];
      const z = items[items.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener('keydown', alTeclear);
    return () => {
      document.removeEventListener('keydown', alTeclear);
      // Espera a que termine el desmontaje (y la animación de salida) para devolver el foco
      setTimeout(() => {
        if (previo?.isConnected && !ref.current?.isConnected) previo.focus();
      }, 0);
    };
  }, [previo]);

  return ref;
}
