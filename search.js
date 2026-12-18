let games = [];

const searchInput = document.querySelector("#game-search");
const platformSelect = document.querySelector("#platform");
const genreSelect = document.querySelector("#genre");
const yearSelect = document.querySelector("#year");
const regionSelect = document.querySelector("#region");
const results = document.querySelector("#game-results");

document.addEventListener("DOMContentLoaded", function () {
  fetchGames();
  setupEventListeners();
});

function setupEventListeners() {
  document
    .querySelector(".search-row button")
    .addEventListener("click", searchGames);

  platformSelect.addEventListener("change", searchGames);
  genreSelect.addEventListener("change", searchGames);
  yearSelect.addEventListener("change", searchGames);
  regionSelect.addEventListener("change", searchGames);
}

async function fetchGames() {
  const response = await fetch("vgsales.json");
  games = await response.json();

  populateFilters();
  renderGames(games.slice(0, 10));
}

function populateFilters() {
  const platforms = [];
  const genres = [];
  const years = [];

  games.forEach(function (game) {
    if (!platforms.includes(game.Platform)) {
      platforms.push(game.Platform);
    }

    if (!genres.includes(game.Genre)) {
      genres.push(game.Genre);
    }

    if (game.Year !== "N/A" && !years.includes(game.Year)) {
      years.push(game.Year);
    }
  });

  platforms.sort();
  genres.sort();
  years.sort().reverse();

  platformSelect.innerHTML = '<option value="">All Platforms</option>';
  genreSelect.innerHTML = '<option value="">All Genres</option>';
  yearSelect.innerHTML = '<option value="">All Years</option>';

  platforms.forEach(function (platform) {
    platformSelect.innerHTML += `<option>${platform}</option>`;
  });

  genres.forEach(function (genre) {
    genreSelect.innerHTML += `<option>${genre}</option>`;
  });

  years.forEach(function (year) {
    yearSelect.innerHTML += `<option>${year}</option>`;
  });
}

function searchGames() {
  const query = searchInput.value.toLowerCase();
  const platform = platformSelect.value;
  const genre = genreSelect.value;
  const year = yearSelect.value;

  const filteredGames = games.filter(function (game) {
    return (
      game.Name.toLowerCase().includes(query) &&
      (!platform || game.Platform === platform) &&
      (!genre || game.Genre === genre) &&
      (!year || String(game.Year) === year)
    );
  });

  document.querySelector("#result-count").textContent =
    filteredGames.length + " games found";

  renderGames(filteredGames.slice(0, 100));
}

function renderGames(gameList) {
  results.innerHTML = "";

  const region = regionSelect.value || "Global_Sales";

  const regionNames = {
    NA_Sales: "North America Sales",
    EU_Sales: "Europe Sales",
    JP_Sales: "Japan Sales",
    Other_Sales: "Other Sales",
    Global_Sales: "Global Sales",
  };

  document.querySelector(".results-table th:last-child").textContent =
    regionNames[region];

  if (gameList.length === 0) {
    results.innerHTML = '<tr><td colspan="7">No games found.</td></tr>';
    return;
  }

  gameList.forEach(function (game) {
    results.innerHTML += `
            <tr>
                <td>${game.Rank}</td>
                <td>${game.Name}</td>
                <td>${game.Platform}</td>
                <td>${game.Year}</td>
                <td>${game.Genre}</td>
                <td>${game.Publisher}</td>
                <td>${game[region]}</td>
            </tr>
        `;
  });
}
