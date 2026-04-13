import React from 'react';
import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  const addToFavorites = (e) => {
    e.preventDefault(); // 🚫 prevent navigation

    let favs = JSON.parse(localStorage.getItem("favorites")) || [];

    // avoid duplicates
    if (!favs.find(m => m.id === movie.id)) {
      favs.push(movie);
      localStorage.setItem("favorites", JSON.stringify(favs));
      alert("Added to Favorites ❤️");
    }
  };

  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition relative">

        <img src={imageUrl} alt={movie.title} />

        <div className="p-2">
          <h3 className="text-sm font-semibold">{movie.title}</h3>
        </div>

        {/* ❤️ BUTTON */}
        <button
          onClick={addToFavorites}
          className="absolute top-2 right-2 bg-red-500 px-2 py-1 rounded text-xs"
        >
          ❤️
        </button>

      </div>
    </Link>
  );
}

export default MovieCard;