"use client";
import { useState } from "react";

const ResultSummary = ({ score, restart }) => {
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) return alert("Please enter your name");

    setSaving(true);

    try {
      await fetch("/api/games/riddles/save-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, score, game: "festivals" }),
      });

      setSaved(true);
    } catch {
      alert("Failed to save score");
    }

    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-6">
      <div className="bg-white max-w-md w-full rounded-2xl shadow-2xl p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Game Completed
        </h1>

        <div className="bg-green-100 text-green-700 rounded-xl py-6 text-4xl font-bold mb-6">
          {score}/250
        </div>

        <p className="text-gray-700 mb-4">
          Great attempt. Save your score on the leaderboard.
        </p>

        <input
          type="text"
          placeholder="Enter your name"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={saving || saved}
        />

        {!saved ? (
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all disabled:bg-blue-300"
          >
            {saving ? "Saving..." : "Save Score"}
          </button>
        ) : (
          <p className="text-green-600 font-semibold mb-4">
            Score saved successfully
          </p>
        )}

        <button
          onClick={restart}
          className="mt-4 w-full border border-gray-500 text-gray-800 py-3 rounded-lg hover:bg-gray-200 transition-all"
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default ResultSummary;
