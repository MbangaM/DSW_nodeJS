const pokemonInput = document.getElementById("pokemonInput");
const searchBtn = document.getElementById("searchBtn");
const messageBox = document.getElementById("messageBox");

const pokemonCardSection = document.getElementById("pokemonCardSection");
const pokemonImage = document.getElementById("pokemonImage");
const pokemonName = document.getElementById("pokemonName");
const pokemonId = document.getElementById("pokemonId");
const pokemonType = document.getElementById("pokemonType");
const pokemonHeight = document.getElementById("pokemonHeight");
const pokemonWeight = document.getElementById("pokemonWeight");
const pokemonAbilities = document.getElementById("pokemonAbilities");
const pokemonStats = document.getElementById("pokemonStats");
const pokemonGrid = document.getElementById("pokemonGrid");

function showMessage(message, isError = false) {
  messageBox.textContent = message;
  messageBox.style.color = isError ? "#ff4d4d" : "#ffffff";
}

function renderStats(stats) {
  pokemonStats.innerHTML = "";

  stats.forEach((stat) => {
    const statRow = document.createElement("div");
    statRow.classList.add("stat-row");

    statRow.innerHTML = `
      <div class="label">
        <span>${stat.name}</span>
        <span>${stat.value}</span>
      </div>
      <div class="progress">
        <div class="progress-bar" style="width: ${Math.min(stat.value, 100)}%"></div>
      </div>
    `;

    pokemonStats.appendChild(statRow);
  });
}

function renderPokemon(pokemon) {
  pokemonCardSection.classList.remove("hidden");

  pokemonImage.src = pokemon.image;
  pokemonImage.alt = pokemon.name;
  pokemonName.textContent = pokemon.name;
  pokemonId.textContent = pokemon.id;
  pokemonType.innerHTML = pokemon.type
    .map((type) => `<span class="type-badge">${type}</span>`)
    .join("");
  pokemonHeight.textContent = pokemon.height;
  pokemonWeight.textContent = pokemon.weight;
  pokemonAbilities.textContent = pokemon.abilities.join(", ");

  renderStats(pokemon.stats);
}

async function fetchPokemon(nameOrId) {
  try {
    showMessage("Loading Pokémon...");

    const response = await fetch(`/api/pokemon/${nameOrId}`);
    const data = await response.json();

    if (!data.success) {
      pokemonCardSection.classList.add("hidden");
      showMessage(data.message || "Could not find Pokémon", true);
      return;
    }

    renderPokemon(data.pokemon);
    showMessage(`Found ${data.pokemon.name}!`);
  } catch (error) {
    pokemonCardSection.classList.add("hidden");
    showMessage("Something went wrong while fetching Pokémon", true);
  }
}

async function loadFeaturedPokemons() {
  try {
    const response = await fetch("/api/pokemons");
    const data = await response.json();

    if (!data.success) {
      pokemonGrid.innerHTML = "<p>Could not load featured Pokémon.</p>";
      return;
    }

    pokemonGrid.innerHTML = "";

    data.pokemons.forEach((pokemon) => {
      const card = document.createElement("div");
      card.classList.add("grid-card");

      card.innerHTML = `
        <img src="${pokemon.image}" alt="${pokemon.name}">
        <h3>${pokemon.name}</h3>
        <p>#${pokemon.id}</p>
        <div>
          ${pokemon.type
            .map((type) => `<span class="type-badge">${type}</span>`)
            .join("")}
        </div>
      `;

      card.addEventListener("click", () => {
        fetchPokemon(pokemon.name);
        window.scrollTo({
          top: 250,
          behavior: "smooth"
        });
      });

      pokemonGrid.appendChild(card);
    });
  } catch (error) {
    pokemonGrid.innerHTML = "<p>Could not load featured Pokémon.</p>";
  }
}

searchBtn.addEventListener("click", () => {
  const value = pokemonInput.value.trim();

  if (!value) {
    showMessage("Please enter a Pokémon name or ID", true);
    return;
  }

  fetchPokemon(value);
});

pokemonInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const value = pokemonInput.value.trim();

    if (!value) {
      showMessage("Please enter a Pokémon name or ID", true);
      return;
    }

    fetchPokemon(value);
  }
});

loadFeaturedPokemons();