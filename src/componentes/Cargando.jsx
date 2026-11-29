
export default function Cargando() {
  return (
    <div role="status" aria-label="Buscando series">
      <p className="mb-5 text-sm text-tinta-suave dark:text-niebla">
        Buscando series...
      </p>

      <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="overflow-hidden rounded-tarjeta border border-linea bg-papel dark:border-linea-noche dark:bg-marino"
          >
            <div className="h-96 motion-safe:animate-pulse bg-linea dark:bg-linea-noche" />

            <div className="space-y-3 p-5">
              <div className="h-4 w-3/4 motion-safe:animate-pulse rounded bg-linea dark:bg-linea-noche" />
              <div className="h-3 w-1/3 motion-safe:animate-pulse rounded bg-linea dark:bg-linea-noche" />
              <div className="h-3 w-full motion-safe:animate-pulse rounded bg-linea dark:bg-linea-noche" />
              <div className="h-3 w-2/3 motion-safe:animate-pulse rounded bg-linea dark:bg-linea-noche" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
