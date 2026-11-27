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
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${v.id === vista? "bg-zinc-900 text-white": "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"}`}
        >
          {v.id === "favoritas" ? `${v.etiqueta} (${totalFavoritas})` : v.etiqueta}
        </button>
      ))}
    </nav>
  );
}
