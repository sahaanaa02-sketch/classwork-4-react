import React from "react";

export default function MovieStats({ stats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="p-5 bg-blue-50 dark:bg-slate-800/60 rounded-2xl border border-blue-100 dark:border-slate-700 text-center">
        <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
          📊 Total Movies
        </div>
        <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">
          {stats.totalMovies}
        </div>
      </div>
      <div className="p-5 bg-emerald-50 dark:bg-slate-800/60 rounded-2xl border border-emerald-100 dark:border-slate-700 text-center">
        <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
          ✅ Watched Movies
        </div>
        <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
          {stats.watchedMovies}
        </div>
      </div>
      <div className="p-5 bg-fuchsia-50 dark:bg-slate-800/60 rounded-2xl border border-fuchsia-100 dark:border-slate-700 text-center">
        <div className="text-xs font-semibold text-fuchsia-600 dark:text-fuchsia-400 uppercase tracking-wider">
          🎟️ Total Tickets
        </div>
        <div className="text-3xl font-extrabold text-fuchsia-600 dark:text-fuchsia-400 mt-1">
          {stats.totalTickets}
        </div>
      </div>
    </div>
  );
}