"use client";
import { useState, useEffect } from "react";
import { Check, X } from "lucide-react";

export default function QuestionSection({
  bgImage,
  question,
  currentQIndex,
  totalQuestions,
  onAnswer,
  goToNext,
}) {
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  // Reset state when question changes
  useEffect(() => {
    setSelected(null);
    setShowAnswer(false);
  }, [currentQIndex]);

  const handleClick = (option) => {
    if (selected !== null) return;
    setSelected(option);
    setShowAnswer(true);

    const isCorrect = option === question.answer;
    onAnswer(isCorrect); // update score

    setTimeout(() => {
      goToNext(); // advance after showing feedback
    }, 1500);
  };

  const getButtonClass = (option) => {
    if (!showAnswer) return "bg-orange-500 text-white hover:bg-orange-400";
    if (option === question.answer) return "bg-green-500 text-white";
    if (option === selected && option !== question.answer)
      return "bg-red-500 text-white";
    return "bg-gray-200 text-gray-600 cursor-not-allowed";
  };

  const renderIcon = (option) => {
    if (!showAnswer) return null;
    if (option === question.answer)
      return <Check className="w-5 h-5 ml-2 inline" />;
    if (option === selected && option !== question.answer)
      return <X className="w-5 h-5 ml-2 inline" />;
    return null;
  };

  return (
    <div
      className="relative min-h-screen w-full flex items-center justify-center p-6 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Blur overlay */}
      <div className="absolute inset-0 backdrop-blur-xs bg-white/20"></div>

      <div className="relative z-10 w-full max-w-xl bg-white shadow-lg rounded-xl p-6 border border-orange-200 transition-all duration-300">
        <h1 className="text-3xl font-bold text-orange-700 mb-4">
          Question {currentQIndex + 1} of {totalQuestions}
        </h1>

        <p className="mb-6 text-gray-800 text-lg">{question.question}</p>

        <div className="grid gap-4">
          {question.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleClick(opt)}
              className={`py-2 px-4 rounded-lg flex items-center justify-between transition ${getButtonClass(
                opt
              )}`}
            >
              <span>{opt}</span>
              {renderIcon(opt)}
            </button>
          ))}
        </div>

        {showAnswer && selected !== question.answer && (
          <p className="mt-6 text-gray-700 bg-green-100 p-3 rounded-lg">
            Correct Answer: <strong>{question.answer}</strong>
          </p>
        )}

        <p className="mt-4 text-gray-500 text-sm">
          Keep going. Every correct answer brings you closer to mastering your
          state.
        </p>
      </div>
    </div>
  );
}
