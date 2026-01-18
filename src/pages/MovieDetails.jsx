import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';

const MovieDetails = () => {
  const { id } = useParams(); // On récupère l'ID du film depuis l'URL (ex: /movie/12345)
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  // On récupère tes films locaux pour vérifier si l'ID correspond à l'un d'eux
  const myMovies = useSelector((state) => state.movies.myMovies);

  // TA CLE API ICI (La même que tu as mise en dur tout à l'heure)
  const API_KEY = "2b87935c085bbbe30a6f389db9ed6dc5"; 

  useEffect(() => {
    // 1. Est-ce que ce film est dans mes ajouts locaux ?
    const localMovie = myMovies.find((m) => m.id.toString() === id);

    if (localMovie) {
      setMovie(localMovie);
      setLoading(false);
    } else {
      // 2. Sinon, on demande à l'API TMDB
      axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=fr-FR`)
        .then((response) => {
          setMovie(response.data);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Erreur chargement détails:", error);
          setLoading(false);
        });
    }
  }, [id, myMovies]);

  if (loading) return <div className="loading-text">Chargement des infos...</div>;
  if (!movie) return <div className="error-text">Film introuvable !</div>;

  // Gestion de l'image (API ou Placeholder)
  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=Pas+d\'image';

  return (
    <div className="page-container">
      <Link to="/" className="back-btn">← Retour</Link>
      
      <div className="movie-details-container">
        {/* Colonne Gauche : L'Affiche */}
        <div className="details-poster">
          <img src={imageUrl} alt={movie.title} />
        </div>

        {/* Colonne Droite : Les Infos */}
        <div className="details-info">
          <h1>{movie.title}</h1>
          
          <div className="meta-info">
            <span className="release-date">Sortie : {movie.release_date}</span>
            {movie.vote_average > 0 && (
              <span className="rating">⭐ {movie.vote_average.toFixed(1)}/10</span>
            )}
          </div>

          <div className="genres">
            {movie.genres && movie.genres.map(g => (
              <span key={g.id} className="genre-tag">{g.name}</span>
            ))}
          </div>

          <h3>Synopsis</h3>
          <p className="overview">{movie.overview || "Aucune description disponible."}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;