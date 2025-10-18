# Movie Explorer - Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

## API Key Setup ✅

**API key is already configured!** The app is now connected to the OMDb API and will search real movies.

- ✅ API key: `e3320d5d` is configured in `.env` file
- ✅ Real movie data from [OMDb API](https://www.omdbapi.com/)
- ✅ No additional setup required

If you need to change the API key, simply edit the `.env` file:
```
VITE_OMDB_API_KEY=your_new_api_key_here
```

## Features

✅ **Movie Search** - Search for movies using OMDb API or demo data
✅ **Watchlist** - Add/remove movies from your personal watchlist
✅ **Theme Toggle** - Switch between light and dark modes
✅ **Persistent Storage** - Watchlist and theme preferences saved in localStorage
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Performance Optimized** - Uses React.memo, useCallback, and useMemo

## Project Structure

```
movie-explorer/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx      # Navigation and theme toggle
│   │   ├── SearchBar.jsx   # Movie search input
│   │   ├── MovieCard.jsx   # Individual movie display
│   │   ├── MovieGrid.jsx   # Grid layout for movies
│   │   ├── Notification.jsx # Toast notifications
│   │   └── ApiKeyNotice.jsx # API key setup notice
│   ├── context/            # React Context providers
│   │   └── ThemeContext.jsx # Theme management
│   ├── hooks/              # Custom hooks
│   │   └── useLocalStorage.js # localStorage management
│   ├── pages/              # Page components
│   │   ├── Home.jsx        # Movie search page
│   │   └── Watchlist.jsx   # Watchlist page
│   ├── store/              # Redux store
│   │   ├── index.js        # Store configuration
│   │   └── slices/         # Redux slices
│   │       ├── moviesSlice.js    # Movie search state
│   │       └── watchlistSlice.js # Watchlist state
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles
├── .env                    # Environment variables (create this)
├── package.json            # Dependencies and scripts
├── setup-api-key.js        # API key setup script
└── README.md               # Project documentation
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run setup-api` - Interactive API key setup

## Technologies Used

- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **TailwindCSS** - Styling
- **Vite** - Build tool
- **OMDb API** - Movie data (optional)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### API Key Issues
- Make sure your `.env` file is in the root directory
- Ensure the API key is correct and active
- Check the browser console for any error messages

### Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version (requires 16+)

### Styling Issues
- Ensure TailwindCSS is properly configured
- Check if all CSS classes are available

## Demo Data

When no API key is provided, the app uses demo data with popular movies:
- The Shawshank Redemption
- The Godfather
- The Dark Knight
- Pulp Fiction
- Forrest Gump
- Inception
- The Matrix
- Goodfellas
- The Lord of the Rings: The Fellowship of the Ring
- Fight Club

You can search for any of these movies to see the functionality in action!
