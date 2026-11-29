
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
          <h2 className="font-display text-3xl font-bold tracking-tight text-tinta dark:text-crema">
            Descubre series
          </h2>

          <p className="mt-1 text-sm text-tinta-suave dark:text-niebla">
            Encuentra historias que te enganchen.
          </p>
        </div>

        <span className="shrink-0 rounded-full border border-linea bg-papel px-3 py-1.5 text-sm font-medium text-tinta-suave dark:border-linea-noche dark:bg-cine dark:text-niebla">
          {series.length} {series.length === 1 ? "serie" : "series"}
        </span>

      </div>

  
      <ul className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {series.map((serie) => (
          <li key={serie.id} className="motion-safe:animate-entrada">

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
