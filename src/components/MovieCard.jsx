import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToWatchlist, removeFromWatchlist } from '../store/slices/watchlistSlice';

const MovieCard = React.memo(({ movie }) => {
  const dispatch = useDispatch();
  const watchlist = useSelector(state => state.watchlist.movies);
  
  const isInWatchlist = watchlist.some(watchlistMovie => watchlistMovie.imdbID === movie.imdbID);

  const handleToggleWatchlist = useCallback(() => {
    if (isInWatchlist) {
      dispatch(removeFromWatchlist(movie.imdbID));
    } else {
      dispatch(addToWatchlist(movie));
    }
  }, [dispatch, movie, isInWatchlist]);

  return (
    <div className="card p-4 hover:shadow-lg transition-shadow duration-200">
      <div className="aspect-w-2 aspect-h-3 mb-4">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-full h-64 object-cover rounded-lg"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-64 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            <span className="text-gray-500 dark:text-gray-400 text-sm">No Image</span>
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 line-clamp-2">
          {movie.Title}
        </h3>
        
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {movie.Year}
        </p>
        
        {movie.Type && (
          <p className="text-xs text-gray-500 dark:text-gray-500 capitalize">
            {movie.Type}
          </p>
        )}
        
        <button
          onClick={handleToggleWatchlist}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${
            isInWatchlist
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
        </button>
      </div>
    </div>
  );
});

MovieCard.displayName = 'MovieCard';

export default MovieCard;
