import { configureStore } from '@reduxjs/toolkit';
import moviesReducer from './slices/moviesSlice';
import watchlistReducer from './slices/watchlistSlice';

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    watchlist: watchlistReducer,
  },
});

export default store;
