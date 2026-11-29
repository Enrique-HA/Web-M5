export default function SelectorTema({ tema, onAlternar }) {
  const esOscuro = tema === "oscuro";

  return (
    <button
      type="button"
      onClick={onAlternar}
      aria-label={esOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-linea text-xl text-tinta transition-colors outline-hidden hover:bg-papel focus-visible:ring-2 focus-visible:ring-tinta dark:border-linea-noche dark:text-crema dark:hover:bg-cine dark:focus-visible:ring-crema"
    >
      <span aria-hidden="true">{esOscuro ? "☀" : "☾"}</span>
    </button>
  );
}
