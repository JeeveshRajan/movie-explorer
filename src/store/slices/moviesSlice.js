import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock data for demo purposes when API key is not available
const mockMovies = [
  {
    imdbID: '1',
    Title: 'The Shawshank Redemption',
    Year: '1994',
    Type: 'movie',
    Poster: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDU3ODc@._V1_SX300.jpg'
  },
  {
    imdbID: '2',
    Title: 'The Godfather',
    Year: '1972',
    Type: 'movie',
    Poster: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg'
  },
  {
    imdbID: '3',
    Title: 'The Dark Knight',
    Year: '2008',
    Type: 'movie',
    Poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg'
  },
  {
    imdbID: '4',
    Title: 'Pulp Fiction',
    Year: '1994',
    Type: 'movie',
    Poster: 'https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg'
  },
  {
    imdbID: '5',
    Title: 'Forrest Gump',
    Year: '1994',
    Type: 'movie',
    Poster: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg'
  },
  {
    imdbID: '6',
    Title: 'Inception',
    Year: '2010',
    Type: 'movie',
    Poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg'
  },
  {
    imdbID: '7',
    Title: 'The Matrix',
    Year: '1999',
    Type: 'movie',
    Poster: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg'
  },
  {
    imdbID: '8',
    Title: 'Goodfellas',
    Year: '1990',
    Type: 'movie',
    Poster: 'https://m.media-amazon.com/images/M/MV5BY2NkZjEzMDgtMWRkYy00YjVkLThjOTgtYzFkYzQ2YjQwYjQwXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg'
  },
  {
    imdbID: '9',
    Title: 'The Lord of the Rings: The Fellowship of the Ring',
    Year: '2001',
    Type: 'movie',
    Poster: 'https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_SX300.jpg'
  },
  {
    imdbID: '10',
    Title: 'Fight Club',
    Year: '1999',
    Type: 'movie',
    Poster: 'https://m.media-amazon.com/images/M/MV5BMmEzNTkxYjQtZTc0MC00YTVjLTg5ZTEtZWMwOWVlYzY0NWIwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg'
  }
];

// Async thunk for fetching movies
export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (searchTerm, { rejectWithValue }) => {
    try {
      const apiKey = import.meta.env.VITE_OMDB_API_KEY;
      console.log('API Key available:', !!apiKey);
      console.log('Search term:', searchTerm);
      
      // If no API key is provided, use mock data
      if (!apiKey || apiKey === 'your_api_key_here') {
        console.log('Using mock data');
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Filter mock data based on search term
        const filteredMovies = mockMovies.filter(movie =>
          movie.Title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        if (filteredMovies.length === 0) {
          throw new Error('No movies found');
        }
        
        return filteredMovies;
      }
      
      console.log('Using real API with key:', apiKey.substring(0, 4) + '...');
      const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}&type=movie`;
      console.log('API URL:', url);
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }
      
      const data = await response.json();
      console.log('API Response:', data);
      
      if (data.Response === 'False') {
        throw new Error(data.Error || 'No movies found');
      }
      
      return data.Search || [];
    } catch (error) {
      console.error('Error fetching movies:', error);
      return rejectWithValue(error.message);
    }
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState: {
    searchResults: [],
    loading: false,
    error: null,
    searchTerm: '',
  },
  reducers: {
    clearSearch: (state) => {
      state.searchResults = [];
      state.error = null;
      state.searchTerm = '';
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
        state.error = null;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.searchResults = [];
      });
  },
});

export const { clearSearch, setSearchTerm } = moviesSlice.actions;
export default moviesSlice.reducer;
