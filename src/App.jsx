import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import SearchPage from './pages/SearchPage';
import AddMovie from './pages/AddMovie';
import MovieDetails from './pages/MovieDetails';
import './App.css'; // On garde ça vide pour l'instant, le style est dans index.css

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Barre de navigation */}
        <nav>
          <div className="nav-links">
            <Link to="/" className="nav-link">Accueil</Link>
            <Link to="/search" className="nav-link">Recherche</Link>
            <Link to="/add" className="nav-link">Ajouter un film</Link>
          </div>
        </nav>

        {/* Le contenu qui change selon l'URL */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/add" element={<AddMovie />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;