"use client";
import { useEffect, useState } from "react";

export default function Leaderboard({ state }) {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    if (!state) return;

    const fetchLeaderboard = async () => {
      try {
        const res = await fetch(`/api/games/quiz?state=${state}`);
        const data = await res.json();
        setScores(data.leaderboard || []);
      } catch (err) {
        console.error("Failed to fetch leaderboard:", err);
      }
    };

    fetchLeaderboard();
  }, [state]);

  const sortedScores = [...scores].sort((a, b) => b.score - a.score);

  return (
    <div className="mt-8 bg-gray-100 p-4 rounded-lg shadow-inner">
      <h2 className="text-xl font-semibold mb-2 text-gray-700">
        {state} Leaderboard
      </h2>
      {sortedScores.length === 0 ? (
        <p className="text-gray-600">No scores yet. Be the first!</p>
      ) : (
        <ol className="list-decimal list-inside text-gray-600">
          {sortedScores.map((p, idx) => (
            <li key={idx}>
              {p.name} - {p.score}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
