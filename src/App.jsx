import React, { createContext, useContext, useReducer, useState, useMemo, useCallback } from "react";
import Header from "./components/Header";
import MovieForm from "./components/MovieForm";
import MovieStats from "./components/MovieStats";
import MovieList from "./components/MovieList";

const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

function movieReducer(state, action) {
  switch (action.type) {
    case "ADD_MOVIE":
      return [
        ...state,
        {
          id: Date.now(),
          title: action.payload.title,
          tickets: action.payload.tickets || 1,
          watched: false,
        },
      ];
    case "TOGGLE_WATCHED":
      return state.map((m) => (m.id === action.payload ? { ...m, watched: !m.watched } : m));
    case "REMOVE_MOVIE":
      return state.filter((m) => m.id !== action.payload);
    default:
      return state;
  }
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [movies, dispatch] = useReducer(movieReducer, []);

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  const handleAddMovie = useCallback((title, tickets) => {
    dispatch({
      type: "ADD_MOVIE",
      payload: { title, tickets: parseInt(tickets) || 1 },
    });
  }, []);

  const handleToggleWatched = useCallback((id) => {
    dispatch({ type: "TOGGLE_WATCHED", payload: id });
  }, []);

  const handleRemoveMovie = useCallback((id) => {
    dispatch({ type: "REMOVE_MOVIE", payload: id });
  }, []);

  const stats = useMemo(() => {
    const totalMovies = movies.length;
    const watchedMovies = movies.filter((m) => m.watched).length;
    const totalTickets = movies.reduce((sum, m) => sum + Number(m.tickets), 0);
    return { totalMovies, watchedMovies, totalTickets };
  }, [movies]);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <div className={darkMode ? "dark" : ""}>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300 py-10 px-4">
          <div className="max-w-3xl mx-auto space-y-6">
            <Header />
            <MovieForm onAddMovie={handleAddMovie} />
            <MovieStats stats={stats} />
            <MovieList
              movies={movies}
              onToggleWatched={handleToggleWatched}
              onRemoveMovie={handleRemoveMovie}
            />
          </div>
        </div>
      </div>
    </ThemeContext.Provider>
  );
}