/** Logo: una B que es también un semáforo. El mismo dibujo está en public/icon.svg. */
export function Logo() {
  return (
    <svg className="marca-logo" viewBox="0 0 100 100" aria-hidden="true">
      <rect width="100" height="100" rx="23" fill="#ffc61a" />
      <path d="M33 15H53A18 18 0 0 1 65.6 45.86A21 21 0 0 1 55 85H33A7 7 0 0 1 26 78V22A7 7 0 0 1 33 15Z" fill="#14161a" />
      <circle cx="48" cy="33" r="9.5" fill="#f0524f" />
      <circle cx="50" cy="65" r="11" fill="#34c77b" />
    </svg>
  );
}

/** Nombre de la app: letra inclinada con la línea segmentada de la calle debajo. */
export function Nombre() {
  return (
    <span className="marca-nombre">
      <span>
        Ruta <b>B</b>
      </span>
    </span>
  );
}
