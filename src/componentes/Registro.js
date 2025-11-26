import React, { useState } from "react";

export default function Registro({ irA }) {
  const [form, setForm] = useState({
    numero_pokedex: "",
    nombre: "",
    tipo: "",
    ataque_especial: "",
    historia: "",
    imagen: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const datos = new FormData();
    Object.keys(form).forEach((key) => {
      datos.append(key, form[key]);
    });

    const respuesta = await fetch("http://localhost/pokemons-registro/backend/guardar_pokemon.php", {
      method: "POST",
      body: datos,
    });

    const resultado = await respuesta.json();
    alert(resultado.mensaje);
  };

  return (
    <div className="contenedor-centro">
      <h2>Registrar Pokémon</h2>
      <form onSubmit={handleSubmit} className="formulario">
        <input
          type="number"
          name="numero_pokedex"
          placeholder="Número de Pokédex"
          value={form.numero_pokedex}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="tipo"
          placeholder="Tipo"
          value={form.tipo}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="ataque_especial"
          placeholder="Ataque Especial"
          value={form.ataque_especial}
          onChange={handleChange}
          required
        />
        <textarea
          name="historia"
          placeholder="Historia del Pokémon"
          value={form.historia}
          onChange={handleChange}
        />
        <input type="file" name="imagen" accept="image/*" onChange={handleChange} />
        <button className="boton" type="submit">Guardar</button>
        <button className="boton" type="button" onClick={() => irA("inicio")}>
          Volver al inicio
        </button>
      </form>
    </div>
  );
}
