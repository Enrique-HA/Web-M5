export default function Filtros({ generos, genero, onCambiarGenero }) {
  return (
    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
      <label
        htmlFor="filtro-genero"
        className="text-sm font-medium text-texto-suave"
      >
        Filtrar por género
      </label>

      <select
        id="filtro-genero"
        value={genero}
        onChange={(e) => onCambiarGenero(e.target.value)}
        className="rounded-control border border-borde-fuerte bg-superficie px-4 py-2.5 text-base text-texto transition"
      >
        <option value="">Todos los géneros</option>

        {generos.map((g) => (
          <option key={g.nombre} value={g.nombre}>
            {g.nombre} ({g.cantidad})
          </option>
        ))}
      </select>
    </div>
  );
}
