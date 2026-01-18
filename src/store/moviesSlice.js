import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// On récupère la clé depuis le fichier .env
const API_KEY = "2b87935c085bbbe30a6f389db9ed6dc5";
const BASE_URL = 'https://api.themoviedb.org/3';

export const fetchPopularMovies = createAsyncThunk(
  'movies/fetchPopular',
  async () => {
    try {
      console.log("Tentative de connexion avec la clé :", API_KEY); // <--- L'espion 1
      const response = await axios.get(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR`);
      console.log("Réponse reçue !", response.data); // <--- L'espion 2
      return response.data.results;
    } catch (error) {
      console.error("ERREUR API :", error); // <--- Si ça plante, ça s'affichera en rouge
      throw error;
    }
  }
);

// Action pour chercher des films
export const searchMovies = createAsyncThunk(
  'movies/search',
  async (query) => {
    const response = await axios.get(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&language=fr-FR`);
    return response.data.results;
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    list: [],         // Liste des films affichés
    status: 'idle',   // État du chargement (loading, succeeded, failed)
    myMovies: []      // Films ajoutés manuellement par toi
  },
  reducers: {
    // Action pour ajouter un film manuellement
    addMovie: (state, action) => {
      state.myMovies.push({ ...action.payload, id: Date.now() }); // On ajoute un ID unique
    }
  },
  extraReducers: (builder) => {
    builder
      // Quand le chargement des films populaires réussit
      .addCase(fetchPopularMovies.fulfilled, (state, action) => {
        state.list = action.payload;
        state.status = 'succeeded';
      })
      // Quand la recherche réussit
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.list = action.payload;
        state.status = 'succeeded';
      });
  }
});

export const { addMovie } = moviesSlice.actions;
export default moviesSlice.reducer;