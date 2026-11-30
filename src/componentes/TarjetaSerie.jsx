
export default function TarjetaSerie({serie,esFavorita,onAlternarFavorita}) {
  return (
    <article className="group h-full overflow-hidden rounded-tarjeta border border-borde bg-superficie shadow-tarjeta transition duration-300 hover:border-acento hover:shadow-elevada motion-safe:hover:-translate-y-1">

      <div className="relative aspect-[2/3] overflow-hidden bg-fondo">

        {serie.imagen ? (
          <img
            src={serie.imagen}
            alt={`Portada de ${serie.nombre}`}
            loading="lazy"
            className="size-full object-cover transition duration-500 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-sm text-texto-suave">
            Sin imagen disponible
          </div>
        )}

     
        <button
          type="button"
          aria-pressed={esFavorita}
          aria-label={
            esFavorita
              ? `Quitar ${serie.nombre} de Mi lista`
              : `Guardar ${serie.nombre} en Mi lista`
          }
          onClick={() => onAlternarFavorita(serie)}
          className={`absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full shadow-tarjeta backdrop-blur transition outline-hidden focus-visible:ring-2 focus-visible:ring-texto ${
            esFavorita
              ? "bg-flotante text-valoracion"
              : "bg-flotante/90 text-texto-suave hover:bg-flotante hover:text-valoracion"
          }`}
        >
          <span className="text-2xl leading-none">
            {esFavorita ? "★" : "☆"}
          </span>
        </button>

      </div>

    
      <div className="p-5">

        <div className="flex items-start justify-between gap-2">

          <h3 className="font-display text-lg font-bold leading-tight text-texto">
            {serie.nombre}
          </h3>

          <span className="rounded-control bg-fondo px-2 py-1 text-xs font-semibold text-valoracion">
            ★ {serie.puntuacion === null
              ? "—"
              : serie.puntuacion}
          </span>

        </div>

       
        {serie.generos.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">

            {serie.generos.slice(0, 3).map((genero) => (
              <span
                key={genero}
                className="rounded-full border border-borde px-2.5 py-1 text-xs text-texto-suave"
              >
                {genero}
              </span>
            ))}

          </div>
        )}

        <p className="mt-3 line-clamp-3 min-h-18 text-sm leading-6 text-texto-suave">
          {serie.resumen || "Sin descripción disponible."}
        </p>

      </div>

    </article>
  );
}
