
import TarjetaSerie from "./TarjetaSerie.jsx";

export default function ListaSeries({
  series,
  favoritas,
  onAlternarFavorita
}) {
  const idsFavoritas = new Set(
    favoritas.map((f) => f.id)
  );

  return (
    <section>

    
      <div className="mb-6 flex items-center justify-between gap-4">

        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-texto">
            Descubre series
          </h2>

          <p className="mt-1 text-sm text-texto-suave">
            Encuentra historias que te enganchen.
          </p>
        </div>

        <span className="rounded-full border border-borde bg-superficie px-3 py-1.5 text-sm font-medium text-texto-suave">
          {series.length} {series.length === 1 ? "serie" : "series"}
        </span>

      </div>

  
      <ul className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {series.map((serie, indice) => (
          <li
            key={serie.id}
            className="motion-safe:animate-aparecer"
            style={{ animationDelay: `${Math.min(indice, 8) * 60}ms` }}
          >

            <TarjetaSerie
              serie={serie}
              esFavorita={idsFavoritas.has(serie.id)}
              onAlternarFavorita={onAlternarFavorita}
            />

          </li>
        ))}

      </ul>

    </section>
  );
}
