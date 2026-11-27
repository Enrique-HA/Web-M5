import { useState } from 'react'
import Buscador from "./componentes/Buscador.jsx";
import SelectorVista from "./componentes/SelectorVista.jsx";
import Filtros from "./componentes/Filtros.jsx";
import ListaSeries from "./componentes/ListaSeries.jsx";
import Cargando from "./componentes/Cargando.jsx";
import Mensaje from "./componentes/Mensaje.jsx";
import { useFetch } from "./hooks/useFetch.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.jsx";
import { obtenerSeries } from "./utils/api.js";
import { contarGeneros, filtrarPorGenero} from "./utils/series.js";

export default function App() {

  const [consulta, setConsulta] = useState("");
  const [vista, setVista] = useState("busqueda");
  const [genero, setGenero] = useState(""); 
  const [favoritas, setFavoritas] = useLocalStorage("busca-serie:favoritas", []);


  const { datos, cargando, error, reintentar } = useFetch(obtenerSeries, consulta);

  const enBusqueda = vista === "busqueda";
  const origen = enBusqueda ? (datos ?? []) : favoritas;
  const generos = contarGeneros(origen);

  const generoActivo = generos.some((g) => g.nombre === genero) ? genero : "";
  const visibles = filtrarPorGenero(origen, generoActivo);


  function buscar(nombre) {
    setConsulta(nombre);
    setVista("busqueda");
    setGenero("");
  }

  function alternarFavorita(serie) {
    setFavoritas((actuales) =>
      actuales.some((f) => f.id === serie.id)
        ? actuales.filter((f) => f.id !== serie.id)
        : [...actuales, serie]
    );
  }

  let contenido;
  if (origen.length > 0) {
    contenido = (
      <ListaSeries series={visibles} favoritas={favoritas} onAlternarFavorita={alternarFavorita} />
    );
  } else if (!enBusqueda) {
    contenido = (
      <Mensaje titulo="Tu lista está vacía">
        <p>Pulsa ☆ en cualquier serie para guardarla aquí.</p>
      </Mensaje>
    );
  } else if (cargando) {
    contenido = <Cargando />;
  } else if (error) {
    contenido = (
      <Mensaje tipo="error" titulo="No se pudieron cargar las series">
        <p>Comprueba tu conexión e inténtalo de nuevo. ({error.message})</p>
        <button type="button" onClick={reintentar}>
          Reintentar
        </button>
      </Mensaje>
    );
  } else if (consulta === "") {
    contenido = (
      <Mensaje titulo="Empieza por buscar una serie">
        <p>Escribe un nombre arriba y pulsa Intro.</p>
      </Mensaje>
    );
  } else {
    contenido = (
      <Mensaje titulo="Sin resultados">
        <p>No hay series que coincidan con «{consulta}». Prueba con otro nombre.</p>
      </Mensaje>
    );
  }

  
return (
  <div className="min-h-screen bg-white">

    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white">
            <span className="text-xl">▶</span>
          </div>

          <span className="text-xl font-bold tracking-tight text-zinc-900">
            Busca-Serie
          </span>
        </div>

        <SelectorVista
          vista={vista}
          onCambiarVista={setVista}
          totalFavoritas={favoritas.length}
        />

      </div>
    </header>

    <section className="bg-zinc-50 px-6 py-20 sm:py-24">

      <div className="mx-auto max-w-4xl text-center">

        <span className="inline-block rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold tracking-widest text-zinc-500">
          DESCUBRE TU PRÓXIMA SERIE
        </span>

        <h1 className="mt-7 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl">
          Historias que merecen
          <span className="block text-zinc-400">
            ser vistas.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-500 sm:text-lg">
          Explora miles de series, encuentra tus favoritas
          y descubre nuevas historias que te engancharán.
        </p>

        <div className="mt-10">
          <Buscador onBuscar={buscar} />
        </div>

        <p className="mt-5 text-xs text-zinc-400">
          Encuentra tu próxima serie favorita con Busca-Serie.
        </p>

      </div>
    </section>

    {/* CONTENIDO PRINCIPAL */}
    <main className="mx-auto max-w-7xl px-6 py-12">

      {origen.length > 0 && (
        <Filtros
          generos={generos}
          genero={generoActivo}
          onCambiarGenero={setGenero}
        />
      )}

      {contenido}

    </main>

    {/* FOOTER */}
    <footer className="border-t border-zinc-200 px-6 py-8 text-center">
      <p className="text-sm text-zinc-500">
        Busca-Serie · Datos proporcionados por{" "}
        <a
          href="https://www.tvmaze.com/"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-zinc-900 underline underline-offset-4"
        >
          TVMaze
        </a>
      </p>
    </footer>

  </div>
);

}
