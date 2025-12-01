"use client"
import { useState } from "react";
import RagaRhythmLandingHero from "./components/InstrumentLanding";
import GameBoard from "./components/Gameboard";
import ResultSummary from "./components/ResultSummary";

const GuessInstrument = () => {
  const [stage, setStage] = useState("landing"); // landing | game | result
  const [score, setScore] = useState(0);

  return (
    <div>
      {stage === "landing" && (
        <RagaRhythmLandingHero start={() => setStage("game")} />
      )}

      {stage === "game" && (
        <GameBoard
          onFinish={(finalScore) => {
            setScore(finalScore);
            setStage("result");
          }}
        />
      )}

      {stage === "result" && (
        <ResultSummary score={score} restart={() => setStage("landing")} />
      )}
    </div>
  );
};

export default GuessInstrument;
