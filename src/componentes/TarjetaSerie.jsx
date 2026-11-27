
export default function TarjetaSerie({
  serie,
  esFavorita,
  onAlternarFavorita
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-200/60">

      {/* PORTADA */}
      <div className="relative aspect-[2/3] overflow-hidden bg-zinc-100">

        {serie.imagen ? (
          <img
            src={serie.imagen}
            alt={`Portada de ${serie.nombre}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-zinc-400">
            Sin imagen disponible
          </div>
        )}

        {/* FAVORITOS */}
        <button
          type="button"
          aria-pressed={esFavorita}
          aria-label={
            esFavorita
              ? `Quitar ${serie.nombre} de Mi lista`
              : `Guardar ${serie.nombre} en Mi lista`
          }
          onClick={() => onAlternarFavorita(serie)}
          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full shadow-md backdrop-blur-sm transition-all ${
            esFavorita
              ? "bg-white text-amber-500"
              : "bg-white/90 text-zinc-500 hover:bg-white hover:text-amber-500"
          }`}
        >
          <span className="text-2xl leading-none">
            {esFavorita ? "★" : "☆"}
          </span>
        </button>

      </div>

      {/* INFORMACIÓN */}
      <div className="p-4">

        <div className="flex items-start justify-between gap-2">

          <h2 className="line-clamp-2 text-base font-bold leading-snug text-zinc-900">
            {serie.nombre}
          </h2>

          <span className="shrink-0 rounded-lg bg-zinc-100 px-2 py-1 text-xs font-semibold text-zinc-700">
            ★ {serie.puntuacion === null
              ? "—"
              : serie.puntuacion}
          </span>

        </div>

        {/* GÉNEROS */}
        {serie.generos.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">

            {serie.generos.slice(0, 3).map((genero) => (
              <span
                key={genero}
                className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-600"
              >
                {genero}
              </span>
            ))}

          </div>
        )}

        {/* SINOPSIS */}
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-500">
          {serie.resumen || "Sin descripción disponible."}
        </p>

      </div>

    </article>
  );
}
