import React, { useState, useRef, useEffect } from "react";

export default function MovieForm({ onAddMovie }) {
  const [titleInput, setTitleInput] = useState("");
  const [ticketsInput, setTicketsInput] = useState("");
  
  // Auto focus input
  const titleInputRef = useRef(null);

  useEffect(() => {
    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!titleInput.trim()) return;

    onAddMovie(titleInput.trim(), ticketsInput);
    setTitleInput("");
    setTicketsInput("");

    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-4"
    >
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          ref={titleInputRef}
          type="text"
          placeholder="Enter movie name"
          value={titleInput}
          onChange={(e) => setTitleInput(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
        />
        <input
          type="number"
          min="1"
          placeholder="Tickets"
          value={ticketsInput}
          onChange={(e) => setTicketsInput(e.target.value)}
          className="w-full sm:w-28 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
        />
      </div>
      <button
        type="submit"
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
      >
        <span>🎬</span> Add Movie
      </button>
    </form>
  );
}