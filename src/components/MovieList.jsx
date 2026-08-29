import React from "react";

export default function MovieList({ movies, onToggleWatched, onRemoveMovie }) {
  if (movies.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400 dark:text-slate-500 flex flex-col items-center gap-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
        <span className="text-2xl">🎬</span>
        <p>No movies added yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {movies.map((movie) => (
        <div
          key={movie.id}
          className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700"
        >
          <div className="space-y-1">
            <h3
              className={`font-bold text-lg ${
                movie.watched ? "line-through text-slate-400 dark:text-slate-500" : ""
              }`}
            >
              {movie.title}
            </h3>
            <div className="flex items-center gap-3 text-xs font-medium">
              <span className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-md">
                🎟️ Tickets: {movie.tickets}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                Status:{" "}
                <span className={movie.watched ? "text-emerald-500 font-semibold" : "text-amber-500 font-semibold"}>
                  {movie.watched ? "Watched" : "Not Watched"}
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleWatched(movie.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                movie.watched
                  ? "bg-amber-500 hover:bg-amber-600 text-white"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white"
              }`}
            >
              {movie.watched ? "Unwatch" : "Watched"}
            </button>
            <button
              onClick={() => onRemoveMovie(movie.id)}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold transition-colors"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}