import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import ApiKeyNotice from '../components/ApiKeyNotice';
import { clearSearch } from '../store/slices/moviesSlice';

const Home = () => {
  const dispatch = useDispatch();
  const { searchResults, loading, error, searchTerm } = useSelector(state => state.movies);

  useEffect(() => {
    // Clear search when component unmounts
    return () => {
      dispatch(clearSearch());
    };
  }, [dispatch]);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Discover Movies
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Search for your favorite movies and add them to your watchlist
        </p>
      </div>

      <SearchBar />

      <ApiKeyNotice />

      {searchTerm && (
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Search Results for "{searchTerm}"
          </h2>
        </div>
      )}

      <MovieGrid 
        movies={searchResults} 
        loading={loading} 
        error={error} 
      />
    </div>
  );
};

export default Home;
