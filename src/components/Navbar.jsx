import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className="flex justify-center items-center gap-40 bg-gray-900 text-white p-4 font-bold text-2xl">

      <Link to="/">Home</Link>
      <Link to="/categories">Categories</Link>
      <Link to="/search">Search</Link>    
      <Link to="/favorites">Favorites</Link> 
    </div>
  );
}

export default Navbar;