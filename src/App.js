import React, { useState } from 'react';
import Inicio from './componentes/Inicio';
import Registro from './componentes/Registro';
import Catalogo from './componentes/Catalogo';
import './App.css'; // 👈 Asegúrate de tener esta línea

function App() {
  const [vista, setVista] = useState('inicio');

  return (
    <>
      {/* Encabezado con franja amarilla */}
      <header className="encabezado">
        <div className="barra-superior">
          <h1 className="titulo-app">Pokédex </h1>
          <p className="subtitulo">Registra tus propios pokemons</p>
        </div>
      </header>

      {/* Cuerpo principal */}
      <main className="contenido-principal">
        {vista === 'inicio' && <Inicio irA={setVista} />}
        {vista === 'registro' && <Registro irA={setVista} />}
        {vista === 'catalogo' && <Catalogo irA={setVista} />}
      </main>


    </>
  );
}

export default App;
