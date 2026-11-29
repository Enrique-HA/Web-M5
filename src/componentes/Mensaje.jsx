
export default function Mensaje({ titulo, tipo = "info", children }) {
  const esError = tipo === "error";

  return (
    <section
      role={esError ? "alert" : "status"}
      className={`rounded-tarjeta border p-8 text-center ${
        esError
          ? "border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950"
          : "border-linea bg-papel dark:border-linea-noche dark:bg-cine"
      }`}
    >
      <div
        className={`mx-auto mb-4 flex size-12 items-center justify-center rounded-full text-xl ${
          esError
            ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100"
            : "bg-crema text-marca dark:bg-noche dark:text-marca-claro"
        }`}
        aria-hidden="true"
      >
        {esError ? "!" : "✦"}
      </div>

      <h2 className="mb-2 font-display text-xl font-bold text-tinta dark:text-crema">
        {titulo}
      </h2>

      <div className="text-sm leading-6 text-tinta-suave dark:text-niebla">
        {children}
      </div>
    </section>
  );
}
