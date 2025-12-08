"use client";
import { useEffect, useState } from "react";

export default function Leaderboard({ state }) {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!state) return;

    const fetchLeaderboard = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `/api/games/quiz/fetch-leaderboard?state=${state}`
        );
        const data = await res.json();
        console.log(data);
        setScores(data.leaderboard || []);
      } catch (err) {
        console.error("Failed to fetch leaderboard:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [state]);

  const sortedScores = [...scores].sort((a, b) => b.score - a.score);

  return (
    <div className="relative w-[1000px] bg-gray-800/80  rounded-xl shadow-2xl border border-gray-700 p-6 flex flex-col items-center justify-center gap-4 ">
      {/* Header */}
      <h2 className="text-3xl uppercase font-serif font-bold mb-4 text-white text-center">
        <span className="text-orange-500">{state}</span> Leaderboard
      </h2>

      {/* Column Titles */}
      <div className="grid w-96  grid-cols-[40px_1fr_60px] text-gray-400 text-sm font-semibold mb-2 px-2">
        <span>Rank</span>
        <span>Player</span>
        <span className="text-right">Score</span>
      </div>

      {/* Scrollable List */}
      <ul className="space-y-2 w-96 overflow-y-auto flex-1 max-h-72">
        {sortedScores.length === 0 ? (
          <li className="text-gray-500 text-center py-10">
            No scores yet. Be the first!
          </li>
        ) : (
          sortedScores.map((p, idx) => (
            <li
              key={idx}
              className={`grid grid-cols-[40px_1fr_60px] items-center p-3 rounded-xl transition-colors ${
                idx === 0
                  ? "bg-yellow-500/10 border-yellow-500/30"
                  : "bg-gray-700/30 hover:bg-gray-700/50"
              }`}
            >
              <span
                className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                  idx === 0
                    ? "bg-yellow-500 text-gray-900"
                    : "bg-gray-600 text-gray-300"
                }`}
              >
                {idx + 1}
              </span>
              <span
                className={`font-medium ${
                  idx === 0 ? "text-yellow-500" : "text-gray-200"
                }`}
              >
                {p.name}
              </span>
              <span className="text-orange-400 font-bold text-right">
                {p.score}
              </span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
