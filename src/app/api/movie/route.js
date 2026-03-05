import { fetchMovie } from "../../../../lib/omdb";
import { generateInsights } from "../../../../lib/ai";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const imdbId = searchParams.get("imdbId");

  if (!imdbId) {
    return Response.json({ error: "IMDb ID required" }, { status: 400 });
  }

  try {
    const movie = await fetchMovie(imdbId);

    const reviews = [
      "Great movie with strong performances",
      "Interesting story but pacing was slow",
      "Amazing visuals and soundtrack",
      "One of the best movies I've seen"
    ];

    let aiInsight;

    try {
      aiInsight = await generateInsights(movie.Plot, reviews);
    } catch (err) {
      console.error("AI error:", err);
      aiInsight = "AI insight temporarily unavailable.";
    }

    return Response.json({
      movie,
      reviews,
      aiInsight,
      sentiment: "Positive"
    });

  } catch (error) {
    console.error(error);
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}