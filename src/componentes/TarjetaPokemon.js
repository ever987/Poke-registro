import React, { useState, useMemo } from 'react';

export default function TarjetaPokemon({ pokemon }) {
  const [idx, setIdx] = useState(0);

  const slides = useMemo(() => {
    const imgUrl = pokemon.ruta_imagen
      ? (pokemon.ruta_imagen.startsWith('http')
          ? pokemon.ruta_imagen
          : `http://localhost/pokemons-registro/${pokemon.ruta_imagen}`)
      : null;
    return [
      { tipo: 'imagen', contenido: imgUrl },
      { tipo: 'historia', contenido: pokemon.historia || 'Sin historia.' }
    ];
  }, [pokemon]);

  const siguiente = () => setIdx((i) => (i + 1) % slides.length);
  const anterior = () => setIdx((i) => (i - 1 + slides.length) % slides.length);

  return (
    <article className="tarjeta">
      <header>
        <h3>#{pokemon.numero_pokedex} - {pokemon.nombre}</h3>
        <p className="tipo">Tipo: {pokemon.tipo}</p>
      </header>

      <div className="slider">
        <div className="slider-inner" style={{ transform: `translateX(-${idx * 100}%)` }}>
          {slides.map((s, i) => (
            <div className="slide" key={i}>
              {s.tipo === 'imagen' ? (
                s.contenido
                  ? <img src={s.contenido} alt={pokemon.nombre} />
                  : <div className="sin-imagen">Sin imagen</div>
              ) : (
                <div className="historia">{s.contenido}</div>
              )}
            </div>
          ))}
        </div>

        <button className="prev" onClick={anterior} aria-label="Anterior">‹</button>
        <button className="next" onClick={siguiente} aria-label="Siguiente">›</button>
      </div>

      <p className="ataque">
        <strong>Ataque especial:</strong> {pokemon.ataque_especial}
      </p>
    </article>
  );
}
