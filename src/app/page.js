
"use client";

import { useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([
    { name: "Complete DSA practice", done: false },
    { name: "Study Java inheritance", done: false },
    { name: "Revise COA notes", done: false },
    { name: "Practice aptitude questions", done: false },
  ]);

  const [subject, setSubject] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const completed = tasks.filter((task) => task.done).length;
  const progress = Math.round((completed / tasks.length) * 100);

  function addTask() {
    if (!subject.trim()) return;
    setTasks([...tasks, { name: subject, done: false }]);
    setSubject("");
  }

  function solveQuestion() {
    if (!question.trim()) return;
    setAnswer(
      "Your question: " + question +
      "\n\nStart by identifying the main concept. Break it into smaller parts, understand the logic, and practise with a simple example. StudyMate AI is ready to help you learn!"
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex justify-between items-center px-8 py-5 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-cyan-400">
          StudyMate AI
        </h1>
        <span className="text-slate-300">Your Smart Learning Partner</span>
      </nav>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-700 to-blue-800 p-10 mb-10">
          <p className="text-cyan-100 mb-3">WELCOME TO YOUR STUDY SPACE</p>
          <h2 className="text-4xl font-bold mb-4">
            Learn Smarter. Study Better.
          </h2>
          <p className="text-lg text-blue-100">
            Plan your studies, solve doubts and track your academic progress
            with StudyMate AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <p className="text-slate-400">Total Tasks</p>
            <h3 className="text-4xl font-bold mt-3">{tasks.length}</h3>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <p className="text-slate-400">Completed Tasks</p>
            <h3 className="text-4xl font-bold text-green-400 mt-3">
              {completed}
            </h3>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <p className="text-slate-400">Study Progress</p>
            <h3 className="text-4xl font-bold text-cyan-400 mt-3">
              {progress}%
            </h3>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <section className="bg-slate-900 p-7 rounded-2xl border border-slate-800">
            <h3 className="text-2xl font-bold mb-5">📚 My Study Planner</h3>

            <div className="flex gap-2 mb-5">
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter a study task..."
                className="min-w-0 flex-1 p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
              />
              <button
                onClick={addTask}
                className="bg-cyan-600 px-4 rounded-lg hover:bg-cyan-500"
              >
                Add
              </button>
            </div>

            <div className="space-y-4">
              {tasks.map((task, index) => (
                <label key={index} className="flex gap-3 items-center">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() =>
                      setTasks(tasks.map((t, i) =>
                        i === index ? { ...t, done: !t.done } : t
                      ))
                    }
                    className="w-5 h-5 accent-cyan-500"
                  />
                  <span className={task.done ? "line-through text-slate-500" : ""}>
                    {task.name}
                  </span>
                </label>
              ))}
            </div>

            <div className="mt-7 h-3 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-400 transition-all"
                style={{ width: progress + "%" }}
              />
            </div>
            <p className="text-sm text-slate-400 mt-2">
              {completed} of {tasks.length} tasks completed
            </p>
          </section>

          <section className="bg-slate-900 p-7 rounded-2xl border border-slate-800">
            <h3 className="text-2xl font-bold mb-5">🤖 AI Doubt Solver</h3>

            <p className="text-slate-400 mb-4">
              Enter a question or topic you want to understand.
            </p>

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Example: Explain inheritance in Java..."
              className="w-full h-32 p-4 rounded-lg bg-slate-800 border border-slate-700 outline-none resize-none"
            />

            <button
              onClick={solveQuestion}
              className="w-full mt-4 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 font-semibold"
            >
              Explain My Doubt
            </button>

            {answer && (
              <div className="mt-5 p-4 rounded-lg bg-slate-800 whitespace-pre-wrap">
                {answer}
              </div>
            )}
          </section>
        </div>

        <footer className="text-center text-slate-500 py-10">
          © 2026 StudyMate AI | Learn • Practice • Improve
        </footer>
      </section>
    </main>
  );
}
