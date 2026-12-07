import { motion, useInView, animate, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Aparece con un desplazamiento corto al entrar al viewport. */
export function Revelar({
  children,
  retraso = 0,
  className,
  como = 'div'
}: {
  children: ReactNode;
  retraso?: number;
  className?: string;
  como?: 'div' | 'section' | 'li' | 'article';
}) {
  const M = motion[como];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1], delay: retraso }}
    >
      {children}
    </M>
  );
}

/** Número que cuenta hasta su valor cuando entra en pantalla. */
export function NumeroAnimado({ valor, decimales = 0, sufijo = '' }: { valor: number; decimales?: number; sufijo?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useInView(ref, { once: true });
  const reducir = useReducedMotion();
  const [mostrado, setMostrado] = useState(reducir ? valor : 0);
  useEffect(() => {
    if (!visto) return;
    if (reducir) {
      setMostrado(valor);
      return;
    }
    const c = animate(0, valor, { duration: 1.1, ease: [0.2, 0.8, 0.2, 1], onUpdate: setMostrado });
    return () => c.stop();
  }, [visto, valor, reducir]);
  return (
    <span ref={ref}>
      {mostrado.toLocaleString('es-CL', { minimumFractionDigits: decimales, maximumFractionDigits: decimales })}
      {sufijo}
    </span>
  );
}
