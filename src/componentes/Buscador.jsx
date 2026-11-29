import { useState } from "react";

export default function Buscador({onBuscar}) {
  const [texto, setTexto] = useState("");

  function manejarEnvio(evento) {
    evento.preventDefault();
    onBuscar(texto.trim());
  }

  const sinTexto = texto.trim() === "";

  return (
    <form onSubmit={manejarEnvio} role="search" className="mx-auto w-full max-w-2xl">
      <label className="sr-only">Nombre de la serie</label>
      <div className="flex items-center gap-2 rounded-tarjeta border border-tinta-suave bg-papel p-2 shadow-tarjeta transition focus-within:ring-2 focus-within:ring-marca dark:border-niebla dark:bg-cine dark:focus-within:ring-marca-claro">
        <input
          type="search"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Breaking Bad, The Wire, Dark…"
          className="min-w-0 flex-1 bg-transparent px-2 py-3 text-base text-tinta outline-hidden placeholder:text-tinta-suave dark:text-crema dark:placeholder:text-niebla"
        />
        <button type="submit" disabled={sinTexto} className="cursor-pointer rounded-control bg-marca px-6 py-3 text-sm font-semibold text-white transition-colors outline-hidden hover:bg-marca-oscuro focus-visible:ring-2 focus-visible:ring-tinta disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-crema">
          Buscar
        </button>
      </div>
    </form>
  );
}
 