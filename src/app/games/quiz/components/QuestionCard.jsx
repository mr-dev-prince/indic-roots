

export default function QuestionSection({ question, currentQIndex, totalQuestions, onAnswer }) {
  return (
    <div className="flex-1 bg-white h-fit shadow-lg rounded-lg p-6 mr-6">
      <h1 className="text-3xl font-bold text-orange-700 mb-4">
        Question {currentQIndex + 1} of {totalQuestions}
      </h1>
      <p className="mb-6 text-gray-800 text-lg">{question.question}</p>
      <div className="grid gap-4">
        {question.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => onAnswer(opt)}
            className="bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-300 transition"
          >
            {opt}
          </button>
        ))}
      </div>
      <p className="mt-6 text-gray-500 text-sm">
        Keep going! Every correct answer brings you closer to mastering your state.
      </p>

    </div>
  );
}
