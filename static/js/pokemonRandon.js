const listPokemons = document.getElementById("list-pokemon");

const getPokemons = async () => {
  const url = `https://pokeapi.co/api/v2/pokemon/?offset=0&limit=1328`;
  return await fetch(url)
    .then((response) => response.json())
    .then((data) => data)
    .catch((error) => console.error("Error fetching Pokémons:", error));
};

const renderPokemons = (pokemons) => {
  let html = "";

  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * pokemons.results.length);
    const pokemon = pokemons.results[randomIndex];

    const id = pokemon.url.split("/")[6];

    const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

    html += `
      <div class="card">
        <div class="margin-10">
          <img src="${imgUrl}" />
          <h3>${pokemon.name}</h3>

        </div>
      </div>
    `;
  }

  listPokemons.innerHTML = html;
};

const openPokemons = async () => {
  const pokemons = await getPokemons();
  renderPokemons(pokemons);
};

openPokemons();
