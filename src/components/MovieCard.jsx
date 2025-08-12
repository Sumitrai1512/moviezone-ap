import React from "react";
import Poster from "./Poster.jsx";
import Tag from "./Tag.jsx"; 

export default function MovieCard({ title, genre, posterUrl, rating }) {
  return (
    <div className="movie-card">
      <Poster src={posterUrl} alt={title} size="medium" />
      <h2>{title}</h2>
      <Tag label={genre} color="#3b82f6" />
      <p>Rating: {rating}</p>
      {rating >= 8 && <Tag label="Recommended" color="#16a34a" />}
    </div>
  );
}