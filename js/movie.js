import { getMovieById, formatDateFR } from "./api.js";

const detail = document.getElementById("detail");
const message = document.getElementById("message");
const id = new URLSearchParams(window.location.search).get("id");

if (!id) {
  message.textContent = "Aucun film sélectionné.";
} else {
  message.textContent = "Chargement...";
  getMovieById(id).then(film => {
    if (film.Response === "False") { message.textContent = "Film introuvable."; return; }
    message.textContent = "";
    const poster = film.Poster !== "N/A" ? film.Poster : "https://via.placeholder.com/300x400?text=Pas+de+poster";
    let notes = "Pas de notes";
    if (film.Ratings) {
      notes = film.Ratings.map(n => n.Source + " : " + n.Value).join(" | ");
    }

    detail.innerHTML = `
      <img src="${poster}" alt="Affiche de ${film.Title}">
      <div>
        <h1>${film.Title} (${film.Year})</h1>
        <p><strong>Genre :</strong> ${film.Genre}</p>
        <p><strong>Acteurs :</strong> ${film.Actors}</p>
        <p><strong>Réalisateur :</strong> ${film.Director}</p>
        <p><strong>Résumé :</strong> ${film.Plot}</p>
        <p><strong>Notes :</strong> ${notes}</p>
        <p><strong>Sortie DVD :</strong> ${formatDateFR(film.DVD)}</p>
      </div>`;
  });
}