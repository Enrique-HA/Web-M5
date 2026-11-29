
export default function TarjetaSerie({
  serie,
  esFavorita,
  onAlternarFavorita
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-tarjeta border border-linea bg-papel shadow-tarjeta transition duration-300 hover:border-marca hover:shadow-elevada motion-safe:hover:-translate-y-1 dark:border-linea-noche dark:bg-cine dark:hover:border-marca-claro">

      {/* PORTADA */}
      <div className="relative h-96 overflow-hidden bg-crema dark:bg-noche">

        {serie.imagen ? (
          <img
            src={serie.imagen}
            alt={`Portada de ${serie.nombre}`}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-sm text-tinta-suave dark:text-niebla">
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
          className={`absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full shadow-tarjeta backdrop-blur transition-colors outline-hidden focus-visible:ring-2 focus-visible:ring-tinta dark:focus-visible:ring-crema ${
            esFavorita
              ? "bg-papel text-estrella dark:bg-noche dark:text-estrella-claro"
              : "bg-papel/90 text-tinta-suave hover:bg-papel hover:text-estrella dark:bg-noche/90 dark:text-niebla dark:hover:bg-noche dark:hover:text-estrella-claro"
          }`}
        >
          <span className="text-2xl leading-none">
            {esFavorita ? "★" : "☆"}
          </span>
        </button>

      </div>

      {/* INFORMACIÓN */}
      <div className="flex-1 p-5">

        <div className="flex items-start justify-between gap-2">

          <h3 className="font-display text-lg font-bold leading-tight text-tinta dark:text-crema">
            {serie.nombre}
          </h3>

          <span className="shrink-0 rounded-control bg-crema px-2 py-1 text-xs font-semibold text-estrella dark:bg-noche dark:text-estrella-claro">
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
                className="rounded-full border border-linea px-2.5 py-1 text-xs text-tinta-suave dark:border-linea-noche dark:text-niebla"
              >
                {genero}
              </span>
            ))}

          </div>
        )}

        {/* SINOPSIS: altura fija de 3 líneas (leading-6 × 3 = h-18) */}
        <p className="mt-3 h-18 overflow-hidden text-sm leading-6 text-tinta-suave dark:text-niebla">
          {serie.resumen || "Sin descripción disponible."}
        </p>

      </div>

    </article>
  );
}
