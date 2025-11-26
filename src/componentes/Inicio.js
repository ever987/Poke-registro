import React from "react";

export default function Inicio({ irA }) {
  return (
    <main className="contenedor-centro">
      <h1>Bienvenido a la Pokédex </h1>
      <div className="botones">
        <button className="boton" onClick={() => irA("registro")}>
          Registrar Pokémon
        </button>
        <button className="boton" onClick={() => irA("catalogo")}>
          Ver Catálogo
        </button>
      </div>
    </main>
  );
}
