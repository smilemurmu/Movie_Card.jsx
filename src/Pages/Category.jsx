import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';

function Category() {
    const { type } = useParams();

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);

        fetch(`https://api.themoviedb.org/3/movie/${type}?api_key=2488d4e240b70a454a48bd1ca019e13d`)
            .then(res => {
                if (!res.ok) {
                    throw new Error("Failed to fetch");
                }
                return res.json();
            })
            .then(data => {
                setMovies(data.results || []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError("Something went wrong!");
                setLoading(false);
            });

    }, [type]);

    return (
        <div className="min-h-screen bg-gray-900 text-white p-6">

            <h1 className="text-3xl font-bold mb-6 capitalize">
                {type.replace("_", " ")} Movies
            </h1>

            {loading && <p>Loading...</p>}

            {error && <p className="text-red-500">{error}</p>}

            {!loading && movies.length === 0 && (
                <p>No movies found</p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>

        </div>
    );
}

export default Category;