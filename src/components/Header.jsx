import React from "react";
import { useTheme } from "../App";

export default function Header() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="flex justify-between items-center bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span>🎬</span> My Favorite Movies
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage your favorite movies
        </p>
      </div>
      <button
        onClick={toggleTheme}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold hover:opacity-90 transition-opacity"
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </header>
  );
}