async function buscarPokemon() {
  const nombre = document.getElementById('pokemon').value.trim().toLowerCase();
  const url = `https://pokeapi.co/api/v2/pokemon/${nombre}`;

  try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error('Pokémon no encontrado');

    const poke = await respuesta.json();

    const habilidades = poke.abilities.map(a => a.ability.name).join(', ');
    const tipos = poke.types.map(t => t.type.name).join(', ');
    const imagen = poke.sprites.front_default;

    document.getElementById('tarjeta').innerHTML = `
      <div class="card">
        <h2>${poke.name.toUpperCase()}</h2>
        <img src="${imagen}" alt="${poke.name}">
        <p><strong>Habilidades:</strong> ${habilidades}</p>
        <p><strong>Tipo:</strong> ${tipos}</p>
        <p><strong>Peso:</strong> ${poke.weight / 10} kg</p>
      </div>
    `;
  } catch (error) {
    document.getElementById('tarjeta').innerHTML = `<p class="error">${error.message}</p>`;
  }
}