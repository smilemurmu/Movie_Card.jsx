import React from 'react'
import { useState } from 'react'
import MovieCard from '../components/MovieCard'

function Search() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);

  const searchMovies = () => {
    fetch(`https://api.themoviedb.org/3/search/movie?api_key=2488d4e240b70a454a48bd1ca019e13d&query=${query}`)
      .then(res => res.json())
      .then(data => setMovies(data.results));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 flex flex-col items-center">

      <h1 className="text-2xl mb-4">Search Movies</h1>

      {/* ✅ SEARCH BAR */}
      <div className="flex gap-2 mb-6">
        <input
          className="p-2 text-black rounded w-64"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
        />

        <button
          className="bg-red-500 px-4 py-2 rounded"
          onClick={searchMovies}
        >
          Search
        </button>
      </div>

      {/* ✅ MOVIE GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

    </div>
  );
}

export default Search;