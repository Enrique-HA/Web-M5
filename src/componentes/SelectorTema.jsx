export default function SelectorTema({ tema, onAlternar }) {
  const esOscuro = tema === "oscuro";

  return (
    <button
      type="button"
      onClick={onAlternar}
      className="size-11 items-center justify-center rounded-full border border-linea text-xl text-tinta transition hover:bg-papel dark:border-linea-noche dark:text-hielo dark:hover:bg-marino"
    >
      <span aria-hidden="true">{esOscuro ? "☀" : "☾"}</span>
    </button>
  );
}
