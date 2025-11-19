const listPokemons = document.getElementById("list-pokemon");
const pokemonDetails = document.getElementById("pokemon-details");

const getPokemons = async () => {
  const url = `https://pokeapi.co/api/v2/pokemon/?offset=0&limit=1328`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching Pokémons:", error);
  }
};

const renderPokemons = (pokemons) => {
  listPokemons.innerHTML = "";
  let html = "";

  pokemons.results.forEach((pokemon) => {
    html += `
      <div class="card" onclick="openPokemon('${pokemon.name}')">
        <div class="margin-10">
          <h3>${pokemon.name}</h3>
        </div>
      </div>
    `;
  });

  listPokemons.innerHTML = html;
};

const getPokemon = async (name) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${name}`;
  try {
    const response = await fetch(url);
    return await response.json();
  } catch (error) {
    console.error("Error fetching Pokémon:", error);
  }
};

const openPokemon = async (name) => {
  const data = await getPokemon(name);

  pokemonDetails.innerHTML = `
    <div class="pokemon-details">
      <h2>Name: ${data.name}</h2>

      <img src="${data.sprites.front_default}" alt="${data.name}" />

      <h3>Stats</h3>
      <ul>
        ${data.stats
          .map((s) => `<li>${s.stat.name}: ${s.base_stat}</li>`)
          .join("")}
      </ul>

      <h3>Abilities</h3>
      <ul>
        ${data.abilities
          .map((a) => `<li>${a.ability.name}</li>`)
          .join("")}
      </ul>

      <button onclick="closeDetails()">Cerrar</button>
    </div>
  `;
};

const closeDetails = () => {
  pokemonDetails.innerHTML = "";
};

const openPokemons = async () => {
  const pokemons = await getPokemons();
  renderPokemons(pokemons);
};

openPokemons();
