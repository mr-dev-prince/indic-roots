"use client";
import { useState } from "react";
import { Play } from "lucide-react";
import Leaderboard from "./Leaderboard";

export default function PlayerForm({ state, onSubmit }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "") return;
    onSubmit(name.trim());
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center gap-16 bg-gray-900 overflow-hidden p-6">
      {/* Background decorative shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-600/10 blur-3xl rounded-l-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-blue-600/10 blur-3xl rounded-tr-full pointer-events-none"></div>

      {/* Form Section */}
      <div className="flex flex-col justify-center items-center gap-12 w-full">
        <div className="flex justify-center w-full items-end h-[70vh]">
          <div className="relative z-10 w-full max-w-md bg-gray-800/80 backdrop-blur-md rounded-3xl shadow-2xl p-10 flex flex-col items-center gap-6 border border-gray-700">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-white text-center">
              Welcome Explorer!
            </h1>
            <p className="text-gray-300 text-center">
              Enter your name to start your journey and test your knowledge about your state.
            </p>

            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full py-3 px-4 rounded-xl border border-gray-600 bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-orange-600/40 transition-all duration-300 transform hover:-translate-y-1"
              >
                Start Quiz <Play size={20} />
              </button>
            </form>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-4 text-sm text-gray-400">
              <div className="flex flex-col items-center">
                <span className="text-xl font-bold text-white">20+</span>
                <span>States</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xl font-bold text-white">10k+</span>
                <span>Players</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xl font-bold text-white">4.8</span>
                <span>Rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Leaderboard Section */}
        <div className="w-full flex items-center justify-center max-w-5xl">
          <Leaderboard state={state.state} />
        </div>
      </div>
    </div>
  );
}
