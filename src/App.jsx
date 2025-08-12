import React, { useState } from "react";
import "./App.css";
import MovieCard from "./components/MovieCard.jsx";
import GuestList from "./components/GuestList.jsx";
import Counter from "./components/Counter.jsx";
import PlanForm from "./components/PlanForm.jsx";

export default function App() {

  const [plan, setPlan] = useState({
    title: "",
    date: "",
    location: ""
  });

  const movie = {
    title: "Love Dreams",
    genre: "Drama",
    posterUrl: "./movie.jpg",
    rating: 8.9
  };

  return (
    <div className="App">
      <h1>🎬 Movie Night Planner</h1>

      <MovieCard
        title={movie.title}
        genre={movie.genre}
        posterUrl={movie.posterUrl}
        rating={movie.rating}
      />

      <GuestList />

      <Counter />

      <PlanForm plan={plan} setPlan={setPlan} />
      <div className="section">
        <h3>Live Plan Preview</h3>
        <p><strong>Movie:</strong> {plan.title || "Not set"}</p>
        <p><strong>Date:</strong> {plan.date || "Not set"}</p>
        <p><strong>Location:</strong> {plan.location || "Not set"}</p>
      </div>
    </div>
  );
}
