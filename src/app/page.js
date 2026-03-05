"use client";

import { useState } from "react";

export default function Home() {
  const [imdbId, setImdbId] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!imdbId) {
      alert("Please enter an IMDb ID");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/movie?imdbId=${imdbId}`);
      const json = await res.json();

      if (!res.ok) {
        setError(json.error || "An error occurred");
        setData(null);
      } else {
        setData(json);
      }
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
   <div
  style={{
    minHeight: "100vh",
    padding: "40px",
    fontFamily: "Arial",
    background:
      "linear-gradient(135deg, #0f172a 0%, #020617 40%, #000000 100%)",
    color: "white"
  }}
>
      <h1>🎬 AI Movie Insight Builder</h1>

      <div
  style={{
    display: "flex",
    justifyContent: "center",
    marginTop: "30px",
    marginBottom: "40px"
  }}
>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      background: "rgba(20,20,30,0.85)",
      padding: "8px",
      borderRadius: "40px",
      border: "1px solid rgba(255,255,255,0.08)",
      backdropFilter: "blur(8px)",
      boxShadow: "0 10px 25px rgba(0,0,0,0.6)"
    }}
  >
    <input
      type="text"
      placeholder="Enter IMDb ID (tt0133093)"
      value={imdbId}
      onChange={(e) => setImdbId(e.target.value)}
      style={{
        background: "transparent",
        border: "none",
        outline: "none",
        color: "white",
        padding: "10px 18px",
        width: "260px",
        fontSize: "15px"
      }}
    />

    <button
      onClick={handleSearch}
      disabled={loading}
      style={{
        background: "linear-gradient(135deg,#2563eb,#7c3aed)",
        border: "none",
        color: "white",
        padding: "10px 20px",
        borderRadius: "30px",
        cursor: "pointer",
        fontWeight: "600"
      }}
    >
      {loading ? "Loading..." : "Search"}
    </button>
  </div>
</div>

      {error && (
        <div style={{ color: "red", marginTop: "20px" }}>
          Error: {error}
        </div>
      )}

      {data && data.movie && (
  <div
  style={{
    display: "flex",
    gap: "40px",
    marginTop: "40px",
    padding: "30px",
    borderRadius: "14px",
    background: "linear-gradient(145deg, rgba(20,20,30,0.9), rgba(10,10,15,0.9))",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.6)"
  }}
>
    <div
  style={{
    position: "relative",
    width: "250px",
    height: "370px"
  }}
>
  
  <div
    style={{
      position: "absolute",
      top: "10px",
      left: "10px",
      width: "100%",
      height: "100%",
      background: "linear-gradient(135deg,#2563eb,#7c3aed)",
      filter: "blur(40px)",
      opacity: 0.35,
      borderRadius: "14px",
      zIndex: 0
    }}
  />

  <img
    src={data.movie.Poster}
    alt="poster"
    style={{
      width: "250px",
      height: "370px",
      objectFit: "cover",
      borderRadius: "12px",
      position: "relative",
      zIndex: 1,
      boxShadow: "0 15px 40px rgba(0,0,0,0.7)"
    }}
  />
</div>

    <div style={{ flex: 1 }}>
      <h2>{data.movie.Title}</h2>

      <p><b>Year:</b> {data.movie.Year}</p>
      <p><b>Rating:</b> ⭐ {data.movie.imdbRating}</p>
      <p><b>Cast:</b> {data.movie.Actors}</p>

      <p style={{ marginTop: "10px" }}>
        <b>Plot:</b> {data.movie.Plot}
      </p>

      <h3 style={{ marginTop: "20px" }}>Audience Sentiment</h3>

      <span
        style={{
          background:
            data.sentiment === "Positive"
              ? "green"
              : data.sentiment === "Mixed"
              ? "orange"
              : "red",
          padding: "6px 12px",
          borderRadius: "6px",
          color: "white",
          display: "inline-block",
          marginBottom: "10px"
        }}
      >
        {data.sentiment}
      </span>

      <h3 style={{ marginTop: "20px" }}>AI Insights</h3>
      <p>{data.aiInsight}</p>

      <h3 style={{ marginTop: "20px" }}>Audience Reviews</h3>

      <ul>
        {data.reviews?.map((review, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {review.slice(0, 200)}...
          </li>
        ))}
      </ul>
    </div>
  </div>
)}
    </div>
  );
}