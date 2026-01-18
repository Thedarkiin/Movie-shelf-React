import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchMovies } from '../store/moviesSlice'; // On importe l'action de recherche
import MovieCard from '../components/MovieCard';

const SearchPage = () => {
  const [query, setQuery] = useState(''); // Pour stocker ce que l'utilisateur tape
  const dispatch = useDispatch();
  const { list, status } = useSelector((state) => state.movies);

  const handleSearch = (e) => {
    e.preventDefault(); // Empêche la page de se recharger
    if (query.trim()) {
      dispatch(searchMovies(query)); // Lance la recherche via Redux
    }
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Rechercher un film</h1>
        
        {/* Formulaire de recherche stylisé */}
        <form onSubmit={handleSearch} style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
          <input
            type="text"
            placeholder="Avengers, Titanic..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              padding: '10px',
              borderRadius: '5px',
              border: 'none',
              width: '300px',
              backgroundColor: '#333',
              color: 'white'
            }}
          />
          <button 
            type="submit" 
            className="details-btn" // On réutilise le style du bouton rouge
            style={{ border: 'none', cursor: 'pointer' }}
          >
            Rechercher
          </button>
        </form>
      </header>

      <div className="movies-grid">
        {/* Si on cherche et qu'on trouve rien */}
        {status === 'succeeded' && list.length === 0 && (
          <p style={{textAlign: 'center', width: '100%'}}>Aucun résultat trouvé.</p>
        )}

        {/* Liste des résultats */}
        {list.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default SearchPage;