import { searchMovies, getMovieById } from "./api.js";

const container = document.getElementById("movies");
const message = document.getElementById("message");
const btnPlus = document.getElementById("loadMore");

// Les films que je considère en tendance
const tendances = ["Guardians of the Galaxy", "Transformers", "Avengers"];
let indexTendance = 0;
let page = 1;

async function afficherFilms() {
  message.textContent = "Chargement...";
  const data = await searchMovies(tendances[indexTendance], page);

  if (data.Response === "True") {
    for (const film of data.Search) {
      // Je vais chercher le résumé pour chaque film (bonus)
      const details = await getMovieById(film.imdbID);
      const poster = film.Poster !== "N/A" ? film.Poster : "https://via.placeholder.com/300x400?text=Pas+de+poster";

      container.innerHTML += `
        <article class="card">
          <img src="${poster}" alt="Affiche de ${film.Title}">
          <h2>${film.Title} (${film.Year})</h2>
          <p>${details.Plot}</p>
          <a href="movie.html?id=${film.imdbID}">En savoir plus</a>
        </article>`;
    }
    message.textContent = "";
  } else {
    message.textContent = "Aucun film trouvé.";
  }
}

btnPlus.addEventListener("click", () => {
  page++;
  if (page > 2) {
    page = 1;
    indexTendance++;
    if (indexTendance >= tendances.length) {
      btnPlus.disabled = true;
      btnPlus.textContent = "Plus de films";
      return;
    }
  }
  afficherFilms();
});

afficherFilms();