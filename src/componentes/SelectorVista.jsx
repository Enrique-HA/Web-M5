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
          className={`h-11 rounded-full px-4 text-sm font-medium transition duration-200 ${
            v.id === vista
              ? "bg-tinta text-hielo dark:bg-hielo dark:text-noche"
              : "text-tinta-suave hover:bg-papel hover:text-tinta dark:text-niebla dark:hover:bg-marino dark:hover:text-hielo"
          }`}
        >
          {v.id === "favoritas" ? `${v.etiqueta} (${totalFavoritas})` : v.etiqueta}
        </button>
      ))}
    </nav>
  );
}
