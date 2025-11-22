"use client";
import { useState } from "react";
import states from "@/utils/all-states-quiz.json";
import QuestionSection from "./components/QuestionCard";
import StateSelector from "./components/StateSelector";
import Result from "./components/Result";
import PlayerForm from "./components/PlayerForm";
import Leaderboard from "./components/Leaderboard";
import Indianstate from "@/assets/Indian-state.jpg";
import Image from "next/image";
import QuizLandingHero from "@/app/games/quiz/components/QuizLanding";

export default function QuizPage() {
  const [selectedState, setSelectedState] = useState(null);
  const [playerName, setPlayerName] = useState("");
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);

  const goToNext = async () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      fetch("/api/games/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: playerName,
          score,
          state: selectedState,
        }),
      })
        .then(() => {
          alert(`Quiz finished! Your score: ${score}/${questions.length}`);
          // Reset or show results page
          setSelectedState(null);
          setPlayerName("");
          setCurrentQIndex(0);
          setScore(0);
        })
        .catch((err) => console.error("Failed to save score:", err));
    }
  };

  const questions = selectedState?.questions || [];

  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore((prev) => prev + 1); // use functional update
    // do NOT advance currentQIndex here
  };

  // TODO: add slider to simulate steps -> instead of conditional component rendering

  // Step 1: State selection
  if (!selectedState) {
    return (
      <div>
        <QuizLandingHero />
        <div className="py-28 px-10 flex flex-col items-center justify-center min-h-screen bg-linear-to-r from-orange-100 via-white to-white-100">
          <h1 className="text-4xl font-bold mb-6 text-center text-orange-500">
            Do You Actually Know Your State?
          </h1>
          <p className="mb-4 text-lg text-gray-700">
            Select a state and test your knowledge. Let’s see how much you
            really know!
          </p>
          <div className="flex justify-end items-center gap-16">
            <StateSelector
              states={states}
              selectedState={selectedState}
              onSelect={(stateName) => {
                const fullStateObj = states.find((s) => s.state === stateName);
                setSelectedState(fullStateObj);
              }}
              layout="grid"
            />
            <div className="w-1/2">
              <Image
                src={Indianstate}
                alt="Map of India"
                className="rounded-lg"
                width={600}
                height={400}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Player name input
  if (selectedState && !playerName) {
    return (
      <PlayerForm
        state={selectedState}
        onSubmit={(name) => setPlayerName(name)}
      />
    );
  }

  // Step 3: Quiz finished
  if (currentQIndex >= questions.length) {
    if (playerName) {
      fetch("/api/games/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: playerName, score, state: selectedState.state }),
      }).catch((err) => console.error("Failed to save score:", err));
    }

    return (
      <Result
        score={score}
        total={questions.length}
        playerName={playerName}
        onPlayAgain={() => {
          setSelectedState(null);
          setPlayerName("");
          setCurrentQIndex(0);
          setScore(0);
        }}
      />
    );
  }

  return (
    <div className=" flex min-h-screen items-center justify-center bg-gray-900">
      <QuestionSection
        bgImage={selectedState.image}
        question={questions[currentQIndex]}
        currentQIndex={currentQIndex}
        totalQuestions={questions.length}
        onAnswer={handleAnswer}
        playerName={playerName}
        goToNext={goToNext}
      />
    </div>
  );
}
