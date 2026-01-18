import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <div className="movie-card">
      <div className="card-image-container">
        <img src={imageUrl} alt={movie.title} loading="lazy" />
        <div className="card-overlay">
          <Link to={`/movie/${movie.id}`} className="details-btn">
            Voir Détails
          </Link>
        </div>
      </div>
      <div className="card-info">
        <h3>{movie.title}</h3>
        <span className="release-date">
          {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}
        </span>
      </div>
    </div>
  );
};

export default MovieCard;