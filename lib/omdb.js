import axios from "axios";

export async function fetchMovie(imdbId) {
  if (!process.env.OMDB_KEY) {
    throw new Error("OMDB_KEY environment variable is not set");
  }

  try {
    const response = await axios.get(
      `https://www.omdbapi.com/?apikey=${process.env.OMDB_KEY}&i=${imdbId}`
    );

    if (response.data.Response === "False") {
      throw new Error(response.data.Error || "Movie not found");
    }

    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error("Invalid OMDB API key. Please get a valid key from https://www.omdbapi.com/apikey.aspx");
    }
    throw error;
  }
}