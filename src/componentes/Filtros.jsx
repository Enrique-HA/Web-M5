export default function Filtros({ generos, genero, onCambiarGenero }) {
  return (
    <div className="mb-8 grid gap-3 sm:flex sm:items-center">
      <label
        htmlFor="filtro-genero"
        className="text-sm font-medium text-tinta-suave"
      >
        Filtrar por género
      </label>

      <select
        id="filtro-genero"
        value={genero}
        onChange={(e) => onCambiarGenero(e.target.value)}
        className="rounded-control border border-tinta-suave bg-papel px-4 py-2.5 text-base text-tinta transition dark:border-niebla dark:bg-marino dark:text-hielo"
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
