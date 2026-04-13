import React from 'react'
import { useEffect, useState } from 'react'
import MovieCard from '../components/MovieCard'

function Home() {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        fetch('https://api.themoviedb.org/3/movie/popular?api_key=2488d4e240b70a454a48bd1ca019e13d')
            .then(res => res.json())
            .then(data => setMovies(data.results));
    }, []);
  return (
    <>
    <div className="bg-black text-white p-2">

      
        <h1 className='text-2xl'>Popular Movies</h1>

        {/* ✅ MOVIE GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
    </>
  )
}

export default Home;