const VISTAS = [
  { id: "busqueda", etiqueta: "Resultados" },
  { id: "favoritas", etiqueta: "Mi lista" },
];

export default function SelectorVista({ vista, onCambiarVista, totalFavoritas }) {
  return (
    <nav className="flex items-center gap-2" aria-label="Vista">
      {VISTAS.map((v) => (
        <button
          key={v.id}
          type="button"
          aria-pressed={v.id === vista}
          onClick={() => onCambiarVista(v.id)}
          className={`h-11 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors duration-200 outline-hidden focus-visible:ring-2 focus-visible:ring-tinta dark:focus-visible:ring-crema ${
            v.id === vista
              ? "bg-tinta text-crema dark:bg-crema dark:text-noche"
              : "text-tinta-suave hover:bg-papel hover:text-tinta dark:text-niebla dark:hover:bg-cine dark:hover:text-crema"
          }`}
        >
          {v.id === "favoritas" ? `${v.etiqueta} (${totalFavoritas})` : v.etiqueta}
        </button>
      ))}
    </nav>
  );
}
