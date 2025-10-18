import { createSlice } from '@reduxjs/toolkit';

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: {
    movies: [],
  },
  reducers: {
    addToWatchlist: (state, action) => {
      const movie = action.payload;
      const existingMovie = state.movies.find(m => m.imdbID === movie.imdbID);
      
      if (!existingMovie) {
        state.movies.push(movie);
      }
    },
    removeFromWatchlist: (state, action) => {
      const movieId = action.payload;
      state.movies = state.movies.filter(movie => movie.imdbID !== movieId);
    },
    clearWatchlist: (state) => {
      state.movies = [];
    },
    loadWatchlist: (state, action) => {
      state.movies = action.payload;
    },
  },
});

export const { 
  addToWatchlist, 
  removeFromWatchlist, 
  clearWatchlist, 
  loadWatchlist 
} = watchlistSlice.actions;

export default watchlistSlice.reducer;
