
"use client";

import { useState } from "react";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  function addNote() {
    if (!title.trim() || !content.trim()) {
      alert("Please enter both title and notes.");
      return;
    }

    setNotes([
      ...notes,
      { id: Date.now(), title, content }
    ]);

    setTitle("");
    setContent("");
  }

  function deleteNote(id) {
    setNotes(notes.filter(note => note.id !== id));
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold text-cyan-400 mb-3">
        My Notes
      </h1>

      <p className="text-slate-400 mb-8">
        Create and organize your study notes.
      </p>

      <div className="max-w-2xl bg-slate-900 p-6 rounded-2xl border border-slate-700">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Enter subject or note title"
          className="w-full p-3 mb-4 bg-slate-800 rounded-lg"
        />

        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Write your study notes here..."
          className="w-full h-36 p-3 bg-slate-800 rounded-lg"
        />

        <button
          onClick={addNote}
          className="mt-4 bg-cyan-600 px-6 py-3 rounded-lg font-bold"
        >
          + Save Note
        </button>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-5">
        Saved Notes ({notes.length})
      </h2>

      <div className="grid md:grid-cols-2 gap-5">
        {notes.map(note => (
          <div key={note.id} className="bg-slate-900 p-6 rounded-xl border border-slate-700">
            <h3 className="text-xl font-bold text-cyan-400">
              {note.title}
            </h3>

            <p className="text-slate-300 whitespace-pre-wrap mt-3">
              {note.content}
            </p>

            <button
              onClick={() => deleteNote(note.id)}
              className="mt-5 text-red-400"
            >
              Delete Note
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
