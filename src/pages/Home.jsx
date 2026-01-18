import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPopularMovies } from '../store/moviesSlice';
import MovieCard from '../components/MovieCard';

const Home = () => {
  const dispatch = useDispatch();
  const { list, status, myMovies } = useSelector((state) => state.movies);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchPopularMovies());
    }
  }, [status, dispatch]);

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Films du moment</h1>
        <p>Découvrez les tendances actuelles</p>
      </header>

      {/* Section Films Ajoutés (s'il y en a) */}
      {myMovies.length > 0 && (
        <section className="user-movies">
          <h2>Mes Ajouts</h2>
          <div className="movies-grid">
            {myMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      )}

      {/* Section Films Populaires */}
      <section className="popular-movies">
        {status === 'loading' && <div className="loader">Chargement...</div>}
        
        <div className="movies-grid">
          {list.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;