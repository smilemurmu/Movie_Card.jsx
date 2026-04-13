import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './Pages/Home';
import Favorites from './Pages/Favorites';
import Categories from './pages/Categories';
import Category from './Pages/Category';
import MovieDetails from './Pages/MovieDetails';
import Search from './Pages/Search';

import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/categories" element={<Categories />} />
        <Route path="/category/:type" element={<Category />} />

        <Route path="/movie/:id" element={<MovieDetails />} />

        <Route path="/search" element={<Search />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </Router>
  );
}

export default App;