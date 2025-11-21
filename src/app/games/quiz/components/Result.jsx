export default function Result({ score, total, onPlayAgain }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-r from-orange-200 via-white to-green-200 p-4">
      <h2 className="text-4xl font-bold text-green-700 mb-4">Congratulations!</h2>
      <p className="text-2xl text-gray-800 mb-4">
        Your Score: {score}/{total}
      </p>
      <button
        className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition"
        onClick={onPlayAgain}
      >
        Play Again
      </button>
    </div>
  );
}
