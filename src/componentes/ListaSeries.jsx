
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
    <section className="mt-10">

      {/* ENCABEZADO */}
      <div className="mb-6 flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
            Descubre series
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            Encuentra historias que te enganchen.
          </p>
        </div>

        <span className="rounded-full bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-600">
          {series.length} {series.length === 1 ? "serie" : "series"}
        </span>

      </div>

      {/* CUADRÍCULA DE SERIES */}
      <ul className="grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {series.map((serie) => (
          <li key={serie.id} className="min-w-0">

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
