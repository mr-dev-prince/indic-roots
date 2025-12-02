"use client";
import { useState } from "react";
import GameBoard from "./components/GameBoard";
import ResultSummary from "./components/ResultSummary";
import { useParams } from "next/navigation";

export default function FestivalRiddles() {
  const [stage, setStage] = useState("game"); 
  const [score, setScore] = useState(0);
  const category = useParams().category;


  const finishGame = (finalScore) => {
    setScore(finalScore);
    setStage("result");
  };

  const restartGame = () => setStage("game");

  return (
    <>
      {stage === "game" && <GameBoard category={category} onFinish={finishGame} />}
      {stage === "result" && (
        <ResultSummary score={score} restart={restartGame} />
      )}
    </>
  );
}
