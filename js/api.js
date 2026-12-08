
import { API_KEY, API_URL } from "./config.js";


export async function searchMovies(query, page = 1) {
  const url = `${API_URL}?apikey=${API_KEY}&s=${query}&page=${page}&type=movie`;
  const res = await fetch(url);
  const data = await res.json();
  return data;
}

export async function getMovieById(id) {
  const url = `${API_URL}?apikey=${API_KEY}&i=${id}&plot=full`;
  const res = await fetch(url);
  const data = await res.json();
  return data;
}

export function formatDateFR(dateStr) {
  if (!dateStr || dateStr === "N/A") return "Non disponible";
  const d = new Date(dateStr);
  return d.toLocaleDateString("fr-FR");
}