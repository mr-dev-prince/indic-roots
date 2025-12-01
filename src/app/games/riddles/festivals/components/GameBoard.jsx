"use client";
import React, { useState } from "react";
import { festivalsRiddles } from "@/constants/Riddles"; // Your festival riddles array

const GameBoard = ({ onFinish }) => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [selected, setSelected] = useState(null);
  const [lock, setLock] = useState(false);

  const riddle = festivalsRiddles[current];

  const handleAnswer = (answer) => {
    if (lock) return;

    setSelected(answer);
    setLock(true);

    // Increment score if correct
    const isCorrect = answer === riddle.answer;
    if (isCorrect) setScore((prev) => prev + 50);

    setTimeout(() => {
      if (current + 1 < festivalsRiddles.length) {
        setCurrent((prev) => prev + 1);
        setShowHint(false);
        setSelected(null);
        setLock(false);
      } else {
        // Save score to backend (mock)
        fetch("/api/saveScore", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ score: isCorrect ? score + 50 : score }),
        }).catch(console.error);

        onFinish(isCorrect ? score + 50 : score);
      }
    }, 1200);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-10 font-sans overflow-hidden">
      {/* Blurred background */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-md opacity-20 z-0"
        style={{ backgroundImage: `url(${riddle.image})` }}
      />

      <h2 className="relative z-10 text-3xl font-bold mb-6 text-orange-600">
        Riddle {current + 1} of {festivalsRiddles.length}
      </h2>

      <div className="relative z-10 bg-white shadow-2xl rounded-xl p-6 max-w-md w-full text-center">
        <p className="text-lg mb-4">{riddle.riddle}</p>

        {showHint && (
          <div className="mb-4 bg-orange-100 text-orange-700 p-3 rounded transition-all">
            Hint: {riddle.hints.join(", ")}
          </div>
        )}

        <div className="flex flex-col gap-3 mb-4">
          {riddle.options.map((opt, idx) => {
            let style = "bg-gray-100 border border-gray-300 hover:bg-gray-200";
            if (selected) {
              if (opt === riddle.answer) style = "bg-green-600 text-white";
              else if (opt === selected) style = "bg-red-600 text-white";
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(opt)}
                disabled={lock}
                className={`${style} p-3 rounded-lg font-medium transition-all duration-200`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => setShowHint((prev) => !prev)}
            className="px-6 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-all"
          >
            {showHint ? "Hide Hint" : "Show Hint"}
          </button>
        </div>
      </div>

    </section>
  );
};

export default GameBoard;
