import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addMovie } from '../store/moviesSlice'; // On importe l'action qu'on a créée tout à l'heure

const AddMovie = () => {
  // 1. On crée des "états" pour stocker ce que l'utilisateur tape
  const [formData, setFormData] = useState({
    title: '',
    overview: '',
    release_date: ''
  });

  const dispatch = useDispatch(); // Pour envoyer l'info à Redux
  const navigate = useNavigate(); // Pour rediriger l'utilisateur après l'ajout

  // 2. Fonction qui met à jour les états quand on tape dans les champs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 3. Fonction déclenchée quand on clique sur "Ajouter"
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche la page de se recharger
    
    // On prépare le nouvel objet film
    const newMovie = {
      ...formData,
      poster_path: null, // Pas d'image pour les films manuels (ou met une URL par défaut si tu veux)
      vote_average: 0
    };

    // On l'envoie au "Cerveau" (Redux)
    dispatch(addMovie(newMovie));

    // On retourne à l'accueil pour voir le résultat
    navigate('/');
  };

  return (
    <div className="page-container" style={{ maxWidth: '600px' }}>
      <header className="page-header">
        <h1>Ajouter un film</h1>
        <p>Le film sera ajouté à votre liste locale.</p>
      </header>

      <form onSubmit={handleSubmit} className="add-movie-form">
        <div className="form-group">
          <label>Titre du film</label>
          <input
            type="text"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            placeholder="Ex: Inception"
          />
        </div>

        <div className="form-group">
          <label>Date de sortie</label>
          <input
            type="date"
            name="release_date"
            required
            value={formData.release_date}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Description (Synopsis)</label>
          <textarea
            name="overview"
            required
            rows="5"
            value={formData.overview}
            onChange={handleChange}
            placeholder="Résumé du film..."
          ></textarea>
        </div>

        <button type="submit" className="details-btn" style={{width: '100%', fontSize: '1.1rem'}}>
          Ajouter à ma liste
        </button>
      </form>
    </div>
  );
};

export default AddMovie;