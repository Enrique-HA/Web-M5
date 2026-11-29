import { useState, useEffect } from 'react'
import Buscador from "./componentes/Buscador.jsx";
import SelectorVista from "./componentes/SelectorVista.jsx";
import Filtros from "./componentes/Filtros.jsx";
import ListaSeries from "./componentes/ListaSeries.jsx";
import Cargando from "./componentes/Cargando.jsx";
import Mensaje from "./componentes/Mensaje.jsx";
import SelectorTema from "./componentes/SelectorTema.jsx";
import { useFetch } from "./hooks/useFetch.jsx";
import { useLocalStorage } from "./hooks/useLocalStorage.jsx";
import { obtenerSeries } from "./utils/api.js";
import { contarGeneros, filtrarPorGenero} from "./utils/series.js";

function temaDelSistema() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
}

export default function App() {

  const [consulta, setConsulta] = useState("");
  const [vista, setVista] = useState("busqueda");
  const [genero, setGenero] = useState(""); 
  const [favoritas, setFavoritas] = useLocalStorage("busca-serie:favoritas", []);
  const [tema, setTema] = useLocalStorage("busca-serie:tema", temaDelSistema());

  useEffect(() => {document.documentElement.classList.toggle("dark", tema === "oscuro");}, [tema]);

  function alternarTema() {
    setTema((actual) => (actual === "oscuro" ? "claro" : "oscuro"));
  }


  const { datos, cargando, error} = useFetch(obtenerSeries, consulta);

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
    contenido = (<ListaSeries series={visibles} favoritas={favoritas} onAlternarFavorita={alternarFavorita} />);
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
    <div className="min-h-screen">

      <header className="border-b border-linea bg-crema/90 backdrop-blur sm:sticky sm:top-0 sm:z-10 dark:border-linea-noche dark:bg-noche/90">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-gutter py-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-control bg-marca text-white">
              <span className="text-xl">▶</span>
            </div>

            <span className="font-display text-2xl font-bold tracking-tight text-tinta dark:text-crema">
              Busca-Serie
            </span>
          </div>

          <div className="flex items-center gap-2">
            <SelectorVista vista={vista} onCambiarVista={setVista} totalFavoritas={favoritas.length}/>
            <SelectorTema tema={tema} onAlternar={alternarTema} />
          </div>

        </div>
      </header>

      <section className="bg-linear-to-b from-marca/10 to-transparent px-gutter py-14 md:py-20 dark:from-marca/30">

        <div className="mx-auto max-w-4xl text-center motion-safe:animate-entrada">

          <h1 className="mt-7 font-display text-4xl font-bold tracking-tight text-tinta sm:text-5xl md:text-6xl dark:text-crema">
            Historias que merecen
            <span className="block italic text-marca dark:text-marca-claro">
              ser vistas.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-tinta-suave sm:text-lg dark:text-niebla">
            Explora infinidad de series, encuentra tus favoritas
            y guárdalas para cuando las quieras ver.
          </p>

          <div className="mt-10">
            <Buscador onBuscar={buscar} />
          </div>


        </div>
      </section>

      <main className="mx-auto max-w-7xl px-gutter py-seccion">

        {origen.length > 0 && (
          <Filtros
            generos={generos}
            genero={generoActivo}
            onCambiarGenero={setGenero}
          />
        )}

        {contenido}

      </main>


      <footer className="border-t border-linea px-gutter py-8 text-center dark:border-linea-noche">
        <p className="text-sm text-tinta-suave dark:text-niebla">
          Busca-Serie · Datos proporcionados por:
          <a
            href="https://www.tvmaze.com/"
            target="_blank"
            rel="noreferrer"
            className=" font-medium text-tinta underline outline-hidden dark:text-crema"
          >
            TVMaze
          </a>
        </p>
      </footer>

    </div>
  );

}
