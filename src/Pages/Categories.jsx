import React from 'react';
import { Link } from 'react-router-dom';

function Categories() {
  const categories = [
    { name: "Popular", path: "popular" },
    { name: "Top Rated", path: "top_rated" },
    { name: "Upcoming", path: "upcoming" },
    { name: "Now Playing", path: "now_playing" },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">

      <h1 className="text-3xl font-bold mb-8 text-center">
        Choose Movie Category
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.path}
            to={`/category/${cat.path}`}
            className="bg-gray-800 hover:bg-blue-500 p-6 rounded-xl text-center transition transform hover:scale-105"
          >
            <h2 className="text-xl font-semibold">{cat.name}</h2>
          </Link>
        ))}
      </div>

    </div>
  );
}

export default Categories;