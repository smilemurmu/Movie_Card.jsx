import React from 'react'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);

    useEffect(() => {
  fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=2488d4e240b70a454a48bd1ca019e13d`)
    .then(res => res.json())
    .then(data => {
      console.log("API DATA:", data); // 👈 ADD THIS
      console.log("ID:", id);
      setMovie(data);
    });
}, [id]);

    if (!movie) return <h2>Loading movie...</h2>;

if (movie.success === false) {
  return <h2>Movie not found ❌</h2>;
}

  return (
  <div className="bg-black text-white min-h-screen p-6">

    <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-6">

      {/* 🎬 POSTER */}
      <img
        className="w-full md:w-1/3 rounded-lg"
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "https://via.placeholder.com/300"
        }
        alt={movie.title}
      />

      {/* 📄 DETAILS */}
      <div>
        <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>

        <p className="text-yellow-400 mb-2">
          ⭐ {movie.vote_average}
        </p>

        <p className="text-gray-300 mb-4">
          {movie.overview}
        </p>

        <p>
          📅 Release: {movie.release_date}
        </p>

        <p>
          🎬 Language: {movie.original_language}
        </p>
      </div>

    </div>

  </div>
);
}

export default MovieDetails;