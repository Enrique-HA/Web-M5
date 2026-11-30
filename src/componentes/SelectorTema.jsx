export default function SelectorTema({ tema, onAlternar }) {
  const esOscuro = tema === "oscuro";

  return (
    <button
      type="button"
      onClick={onAlternar}
      aria-label={esOscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
      className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-borde text-xl text-texto transition outline-hidden hover:bg-superficie focus-visible:ring-2 focus-visible:ring-texto"
    >
      <span aria-hidden="true">{esOscuro ? "☀" : "☾"}</span>
    </button>
  );
}
