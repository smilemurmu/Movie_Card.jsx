import React, { useEffect, useState } from 'react';
import MovieCard from '../components/MovieCard';

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  // ❌ REMOVE FUNCTION
  const removeFromFavorites = (id) => {
    const updated = favorites.filter(m => m.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">

      <h1 className="text-3xl font-bold mb-6 text-center">
        ❤️ Favorites
      </h1>

      {favorites.length === 0 ? (
        <p className="text-center text-gray-400">
          No favorites added yet
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          {favorites.map(movie => (
            <div key={movie.id} className="relative">

              <MovieCard movie={movie} />

              {/* ❌ REMOVE BUTTON */}
              <button
                onClick={(e) => {
                  e.preventDefault(); // 🚫 stop navigation
                  removeFromFavorites(movie.id);
                }}
                className="absolute top-2 left-2 bg-black px-2 py-1 text-xs rounded"
              >
                ❌
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Favorites;