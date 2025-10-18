# Movie Explorer & Watchlist Application

A React application for discovering movies and managing your personal watchlist.

## Features

- 🔍 Search for movies using OMDb API
- 📝 Add/remove movies from watchlist
- 🌙 Light/Dark theme toggle
- 💾 Persistent storage using localStorage
- 📱 Responsive design
- ⚡ Performance optimized with React.memo, useCallback, and useMemo

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **API Key:**
   - ✅ API key is already configured in `.env` file
   - The app will now search real movies from OMDb API
   - If you need to change the API key, edit the `.env` file

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation and theme toggle
│   ├── SearchBar.jsx   # Movie search input
│   ├── MovieCard.jsx   # Individual movie display
│   └── MovieGrid.jsx   # Grid layout for movies
├── context/            # React Context providers
│   └── ThemeContext.jsx # Theme management
├── hooks/              # Custom hooks
│   └── useLocalStorage.js # localStorage management
├── pages/              # Page components
│   ├── Home.jsx        # Movie search page
│   └── Watchlist.jsx   # Watchlist page
├── store/              # Redux store
│   ├── index.js        # Store configuration
│   └── slices/         # Redux slices
│       ├── moviesSlice.js    # Movie search state
│       └── watchlistSlice.js # Watchlist state
├── App.jsx             # Main app component
├── main.jsx            # App entry point
└── index.css           # Global styles
```

## Technologies Used

- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **TailwindCSS** - Styling
- **Vite** - Build tool
- **OMDb API** - Movie data

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Implementation

### State Management
- Redux Toolkit for movies search and watchlist state
- Context API for theme management
- Custom useLocalStorage hook for persistence

### Performance Optimizations
- React.memo for preventing unnecessary re-renders
- useCallback for stable function references
- useMemo for expensive computations
- Lazy loading for images

### Responsive Design
- Mobile-first approach
- TailwindCSS utility classes
- Flexible grid layouts
- Touch-friendly interface

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
