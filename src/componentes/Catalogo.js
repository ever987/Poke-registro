import React, { useEffect, useState } from 'react';
import TarjetaPokemon from './TarjetaPokemon';

export default function Catalogo({ irA }) {
  const [pokemons, setPokemons] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const API = 'http://localhost/pokemons-registro/backend/rutas/catalogo.php';

  // 🔹 Cargar pokemons al iniciar
  const cargarPokemons = () => {
    fetch(API)
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) setPokemons(data);
        else console.error('Respuesta inesperada del backend:', data);
      })
      .catch(err => {
        console.error('Error al cargar catálogo:', err);
        alert('Error al cargar catálogo.');
      });
  };

  useEffect(() => {
    cargarPokemons();
  }, []);

  // 🔹 Eliminar Pokémon
  const eliminar = async (numero_pokedex) => {
    if (!window.confirm('¿Seguro que deseas eliminar este Pokémon?')) return;

    try {
      const formData = new FormData();
      formData.append('numero_pokedex', numero_pokedex);

      const resp = await fetch('http://localhost/pokemons-registro/backend/rutas/eliminar_pokemon.php', {
        method: 'POST',
        body: formData
      });

      const data = await resp.json();
      if (data.exito) {
        alert('Pokémon eliminado correctamente');
        cargarPokemons(); // recarga la lista sin refrescar la página
      } else {
        alert('Error al eliminar: ' + data.mensaje);
      }
    } catch (err) {
      console.error('Error al eliminar:', err);
      alert('No se pudo eliminar el Pokémon.');
    }
  };

  // 🔹 Editar Pokémon
  const editar = async (pokemon) => {
    const nuevoNombre = prompt('Nuevo nombre:', pokemon.nombre);
    if (!nuevoNombre) return;

    try {
      const formData = new FormData();
      formData.append('numero_pokedex', pokemon.numero_pokedex);
      formData.append('nombre', nuevoNombre);
      formData.append('tipo', pokemon.tipo);
      formData.append('ataque_especial', pokemon.ataque_especial);
      formData.append('historia', pokemon.historia);

      const resp = await fetch('http://localhost/pokemons-registro/backend/rutas/modificar_pokemon.php', {
        method: 'POST',
        body: formData
      });

      const data = await resp.json();
      if (data.exito) {
        alert('Pokémon actualizado correctamente');
        cargarPokemons();
      } else {
        alert('Error al actualizar: ' + data.mensaje);
      }
    } catch (err) {
      console.error('Error al actualizar:', err);
      alert('No se pudo actualizar el Pokémon.');
    }
  };

  return (
    <main className="contenedor">
      <h2>Catálogo</h2>

      <div className="catalogo-grid">
        {pokemons.map(p => (
          <div key={p.numero_pokedex} className="tarjeta-container">
            <TarjetaPokemon pokemon={p} />
            <div className="acciones-card">
              <button className="boton" onClick={() => setSeleccionado(p)}>Ver detalle</button>
              <button className="boton" onClick={() => editar(p)}>Editar</button>
              <button className="boton eliminar" onClick={() => eliminar(p.numero_pokedex)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>

      <div className="acciones">
        <button className="boton" onClick={() => irA('inicio')}>Volver</button>
      </div>

      {/* Modal para detalle individual */}
      {seleccionado && (
        <div className="modal">
          <div className="modal-contenido">
            <button className="cerrar" onClick={() => setSeleccionado(null)}>×</button>
            <TarjetaPokemon pokemon={seleccionado} />
          </div>
        </div>
      )}
    </main>
  );
}
