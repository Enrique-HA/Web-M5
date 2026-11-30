
export default function Mensaje({ titulo, tipo = "info", children }) {
  const esError = tipo === "error";

  return (
    <section
      role={esError ? "alert" : "status"}
      className={`rounded-tarjeta border p-8 text-center ${
        esError
          ? "border-aviso-borde bg-aviso-fondo"
          : "border-borde bg-superficie"
      }`}
    >
      <div
        className={`mx-auto mb-4 flex size-12 items-center justify-center rounded-full text-xl ${
          esError
            ? "bg-aviso-icono-fondo text-aviso-icono-texto"
            : "bg-fondo text-acento"
        }`}
        aria-hidden="true"
      >
        {esError ? "!" : "✦"}
      </div>

      <h2 className="mb-2 font-display text-xl font-bold text-texto">
        {titulo}
      </h2>

      <div className="text-sm leading-6 text-texto-suave">
        {children}
      </div>
    </section>
  );
}
