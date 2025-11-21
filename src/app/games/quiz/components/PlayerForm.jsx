"use client";
import { useState } from "react";

export default function PlayerForm({ onSubmit }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "") return; // optional: require a name
    onSubmit(name.trim());
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-r from-orange-200 via-white to-green-200 p-4">
      <h1 className="text-3xl font-bold mb-6 text-blue-800">
        Enter Your Name
      </h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-80">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-700"
        />
        <button
          type="submit"
          className="bg-blue-800 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Start Quiz
        </button>
      </form>
      
    </div>
  );
}
