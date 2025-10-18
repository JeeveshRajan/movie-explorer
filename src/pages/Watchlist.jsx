import React, { useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { loadWatchlist } from '../store/slices/watchlistSlice';
import MovieCard from '../components/MovieCard';

const Watchlist = () => {
  const dispatch = useDispatch();
  const watchlist = useSelector(state => state.watchlist.movies);
  const [localWatchlist, setLocalWatchlist] = useLocalStorage('watchlist', []);

  // Load watchlist from localStorage on component mount
  useEffect(() => {
    if (localWatchlist.length > 0) {
      dispatch(loadWatchlist(localWatchlist));
    }
  }, [dispatch, localWatchlist]);

  // Sync Redux state with localStorage
  useEffect(() => {
    setLocalWatchlist(watchlist);
  }, [watchlist, setLocalWatchlist]);

  const memoizedWatchlist = useMemo(() => watchlist, [watchlist]);

  if (watchlist.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <div className="mb-8">
          <svg className="mx-auto h-24 w-24 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Your Watchlist is Empty
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
          Start adding movies to your watchlist by searching for them on the home page.
        </p>
        <a
          href="/"
          className="btn-primary inline-block"
        >
          Search Movies
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          My Watchlist
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {watchlist.length} movie{watchlist.length !== 1 ? 's' : ''} in your watchlist
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {memoizedWatchlist.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Watchlist;
