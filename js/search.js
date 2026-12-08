import { searchMovies } from "./api.js";

const input = document.getElementById("q");
const form = document.getElementById("searchForm");
const results = document.getElementById("results");
const message = document.getElementById("message");
const btnPlus = document.getElementById("loadMore");

let motCle = "";
let page = 1;
let timer;

function afficherResultats(liste) {
  for (const film of liste) {
    const poster = film.Poster !== "N/A" ? film.Poster : "https://via.placeholder.com/300x400?text=Pas+de+poster";
    results.innerHTML += `
      <article class="card">
        <img src="${poster}" alt="Affiche de ${film.Title}">
        <h2>${film.Title} (${film.Year})</h2>
        <a href="movie.html?id=${film.imdbID}">En savoir plus</a>
      </article>`;
  }
}

async function lancerRecherche(reset = true) {
  if (reset) { page = 1; results.innerHTML = ""; }
  if (!motCle.trim()) { message.textContent = "Tape un titre pour commencer."; return; }

  message.textContent = "Recherche...";
  const data = await searchMovies(motCle, page);

  if (data.Response === "True") {
    afficherResultats(data.Search);
    message.textContent = data.totalResults + " résultat(s) trouvé(s)";
    btnPlus.hidden = false;
  } else {
    message.textContent = "Aucun résultat.";
    btnPlus.hidden = true;
  }
}

// Recherche en temps réel, sans recharger la page
input.addEventListener("input", () => {
  motCle = input.value;
  clearTimeout(timer);
  timer = setTimeout(() => lancerRecherche(true), 400);
});

// On bloque le rechargement du formulaire
form.addEventListener("submit", (e) => {
  e.preventDefault();
  motCle = input.value;
  lancerRecherche(true);
});

btnPlus.addEventListener("click", () => {
  page++;
  lancerRecherche(false);
});