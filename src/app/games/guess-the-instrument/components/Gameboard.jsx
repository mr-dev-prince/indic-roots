"use client";
import { useState, useEffect } from "react";
import questionsData from "@/utils/instruments.json";

function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function getRandomQuestions(data, count = 10) {
  return shuffleArray(data).slice(0, count);
}

const GameBoard = ({ onFinish }) => {
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [lock, setLock] = useState(false);

  useEffect(() => {
    const selectedQuestions = getRandomQuestions(questionsData, 10);
    setQuizQuestions(selectedQuestions);
  }, []);

  useEffect(() => {
    if (quizQuestions.length > 0) {
      generateOptions();
    }
  }, [quizQuestions, current]);

  const generateOptions = () => {
    const correct = quizQuestions[current];
    const others = questionsData.filter((q) => q.id !== correct.id);

    const wrongOptions = shuffleArray(others).slice(0, 3);
    const combinedOptions = shuffleArray([correct, ...wrongOptions]);

    setOptions(combinedOptions);
    setSelected(null);
    setLock(false);
  };

  const handleAnswer = (option) => {
    if (lock) return;

    const correctId = quizQuestions[current].id;
    const isCorrect = correctId === option.id;

    setSelected(option.id);
    if (isCorrect) setScore((prev) => prev + 1);

    setLock(true);

    setTimeout(() => {
      if (current + 1 < quizQuestions.length) {
        setCurrent((prev) => prev + 1);
      } else {
        onFinish(isCorrect ? score + 1 : score);
      }
    }, 1200);
  };

  if (quizQuestions.length === 0) return null;

  const question = quizQuestions[current];
  const title = `Question ${current + 1} of ${quizQuestions.length}`;

return (
  <div className="relative min-h-screen bg-gray-900 flex items-center justify-center px-6 py-20 overflow-hidden">

    {/* Blurred Background Image */}
    <div
      className="absolute inset-0 bg-cover bg-center blur-xl opacity-30 scale-110"
      style={{ backgroundImage: `url(${question.image})` }}
    />

    {/* Foreground Card */}
    <div className="relative bg-white w-full max-w-xl shadow-2xl rounded-xl p-6 text-center z-10">
      <h2 className="text-2xl font-semibold mb-5">
        Question {current + 1} of {quizQuestions.length}
      </h2>

      <div className="flex justify-center mb-6">
        <img
          src={question.image}
          alt="Instrument"
          className="rounded-lg shadow-lg max-h-80 object-contain"
        />
      </div>

      <div className="grid grid-cols-1 gap-3">
        {options.map((opt) => {
          const correctId = question.id;
          const isCorrect = opt.id === correctId;
          const isSelected = selected === opt.id;

          let styles =
            "bg-gray-100 border border-gray-300 hover:bg-gray-200";
          if (selected) {
            if (isCorrect) styles = "bg-green-600 text-white";
            else if (isSelected) styles = "bg-red-600 text-white";
            else styles = "bg-gray-200";
          }

          return (
            <button
              key={opt.id}
              onClick={() => handleAnswer(opt)}
              disabled={lock}
              className={`${styles} p-4 rounded-lg font-medium transition-all duration-200`}
            >
              {opt.name}
            </button>
          );
        })}
      </div>
    </div>
  </div>
);

};

export default GameBoard;
