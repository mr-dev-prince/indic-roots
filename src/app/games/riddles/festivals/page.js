"use client";
import { useState } from "react";
import GameBoard from "./components/GameBoard";
import ResultSummary from "./components/ResultSummary";

export default function FestivalRiddles() {
  const [stage, setStage] = useState("game"); // start directly at game
  const [score, setScore] = useState(0);

  const finishGame = (finalScore) => {
    setScore(finalScore);
    setStage("result");
  };

  const restartGame = () => setStage("game");

  return (
    <>
      {stage === "game" && <GameBoard onFinish={finishGame} />}
      {stage === "result" && (
        <ResultSummary score={score} restart={restartGame} />
      )}
    </>
  );
}
