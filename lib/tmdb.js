import axios from "axios";

export async function fetchReviews(imdbId) {
  try {
    const apiKey = process.env.TMDB_API_KEY;

    const findRes = await axios.get(
      `https://api.themoviedb.org/3/find/${imdbId}?api_key=${apiKey}&external_source=imdb_id`
    );

    const movie = findRes.data.movie_results[0];

    if (!movie) {
      return [];
    }

    const reviewRes = await axios.get(
      `https://api.themoviedb.org/3/movie/${movie.id}/reviews?api_key=${apiKey}`
    );

    return reviewRes.data.results.slice(0,5).map(r => r.content);

  } catch (err) {
    console.error("TMDB error:", err);
    return [];
  }
}