const listPokemons = document.getElementById("list-pokemon");
const pokemonDetails = document.getElementById("pokemon-details");

const getPokemons = async () => {
  const url = `https://pokeapi.co/api/v2/pokemon?limit=1328`;
  const res = await fetch(url);
  return await res.json();
};

const getPokemon = async (name) => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  return await res.json();
};

const getEvolutionChain = async (name) => {
  const speciesRes = await fetch(
    `https://pokeapi.co/api/v2/pokemon-species/${name}`
  );
  const species = await speciesRes.json();
  const evoRes = await fetch(species.evolution_chain.url);
  const evoData = await evoRes.json();
  return evoData.chain;
};

const renderPokemonList = async () => {
  const pokemons = await getPokemons();

  pokemonDetails.innerHTML = "";
  listPokemons.innerHTML = `
      ${pokemons.results
        .map((p) => {
          const id = p.url.split("/")[6];
          const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

          return `
            <div class="card">
              <div class="margin-10" onclick="renderPokemonDetails('${p.name}')">
                <img src="${imgUrl}" alt="${p.name}" />
                <h3>${p.name}</h3>
              </div>
            </div>
          `;
        })
        .join("")}
  `;
};

window.renderPokemonDetails = async (name) => {
  const data = await getPokemon(name);

  listPokemons.innerHTML = "";
  pokemonDetails.innerHTML = `
    <div class="card details-card">
      
      <div class="details-left">
        <h1>${data.name.toUpperCase()}</h1>
        <img class="poke-img" src="${data.sprites.front_default}" />
      </div>

      <div class="details-right">
        <h3>Stats</h3>
        <ul>
          ${data.stats
            .map((s) => `<li>${s.stat.name}: ${s.base_stat}</li>`)
            .join("")}
        </ul>

        <h3>Habilidades</h3>
        <ul>
          ${data.abilities
            .map((a) => `<li>${a.ability.name}</li>`)
            .join("")}
        </ul>

        <div class="btn-evolve-container">
          <button class="btn-allPokemons"
            onclick="renderEvolutionScreen('${data.name}')">
            Ver evoluciones
          </button>
        </div>
      </div>

    </div>
  `;
};

window.renderEvolutionScreen = async (name) => {
  const chain = await getEvolutionChain(name);

  const collect = (node, arr = []) => {
    arr.push(node);
    node.evolves_to.forEach((e) => collect(e, arr));
    return arr;
  };

  const allEvos = collect(chain);

  const evoDetails = [];
  for (let evo of allEvos) {
    const poke = await getPokemon(evo.species.name);
    evoDetails.push(poke);
  }

  listPokemons.innerHTML = "";
  pokemonDetails.innerHTML = `
    <h1>Evoluciones de ${name}</h1>
    <div class="data-container">
      ${evoDetails
        .map(
          (p) => `
          <div class="card">
            <h3>${p.name}</h3>
            <img class="img" src="${p.sprites.front_default}" />
            <p>Height: ${p.height}</p>
            <p>Weight: ${p.weight}</p>
            <p>Tipos: ${p.types.map((t) => t.type.name).join(", ")}</p>

            <h4>Stats</h4>
            <ul>
              ${p.stats
                .map((s) => `<li>${s.stat.name}: ${s.base_stat}</li>`)
                .join("")}
            </ul>
          </div>
        `
        )
        .join("")}
    </div>
  `;
};

renderPokemonList();
