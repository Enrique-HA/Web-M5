export default function SelectorTema({ tema, onAlternar }) {
  const esOscuro = tema === "oscuro";

  return (
    <button
      type="button"
      onClick={onAlternar}
      className="size-11 items-center justify-center rounded-full border border-linea text-xl text-tinta transition-colors hover:bg-papel dark:border-linea-noche dark:text-crema dark:hover:bg-cine"
    >
      <span aria-hidden="true">{esOscuro ? "☀" : "☾"}</span>
    </button>
  );
}
