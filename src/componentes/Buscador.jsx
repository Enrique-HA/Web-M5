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
      <div className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm transition-all focus-within:border-zinc-400 focus-within:ring-4 focus-within:ring-zinc-100">
        <input
          type="search"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Breaking Bad, The Wire, Dark…"
          className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
        />
        <button type="submit" disabled={sinTexto} className="rounded-xl bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40">Buscar</button>
      </div>
    </form>
  );
}
 