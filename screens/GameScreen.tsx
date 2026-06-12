"use client";

import LessonRenderer from "../../components/LessonRenderer";
import { useAdventureState } from "../hooks/useAdventureState";
import { letters } from "../data/letters";
import { numbers } from "../data/numbers";
import { buildWeek, getWeekHeroes } from "@/lib/weekEngine";

export default function GameScreen({
  onExit,
  week = 1,
}: {
  onExit: () => void;
  week?: number;
}) {

  /* -------------------------
     WEEK SYSTEM (NEW CORE)
  --------------------------*/
  const weekData = buildWeek(week);
  const heroes = getWeekHeroes(week);

  /* -------------------------
     OLD ADVENTURE SYSTEM
     (still used for gameplay loop)
  --------------------------*/
  const {
    world,
    index,
    score,
    status,
    start,
    answer,
    reset,
  } = useAdventureState("space");

  const dataset = world === "space" ? letters : numbers;
  const currentItem = dataset[index];
  const isComplete = status === "complete";

  return (
    <div className="lesson-shell">

      {/* 🌌 WEEK HEADER */}
      <header>
        <h1>{weekData.title}</h1>

        {/* HEROES */}
        <div style={{ display: "flex", gap: 12 }}>
          {heroes.map((h) => (
            <div key={h.id}>
              <img src={h.assets.sprite} width={60} />
              <p>{h.displayName}</p>
            </div>
          ))}
        </div>
      </header>

      {/* 🎮 OLD GAME HEADER */}
      <header className="lesson-header">
        <div>
          <h2>
            {world === "space" && "🧚 Space Fairy"}
            {world === "captain" && "🚀 Captain Count"}
            {world === "astro" && "🪐 Astro Shapes"}
          </h2>

          <p>Score: {score}</p>
        </div>

        <button onClick={onExit}>Exit Hub</button>
      </header>

      {/* MODE SWITCH */}
      <div className="mission-progress">
        <button onClick={() => start("space")}>Space</button>
        <button onClick={() => start("captain")}>Captain</button>
        <button onClick={() => start("astro")}>Astro</button>
      </div>

      {/* GAME AREA */}
      <div className="activity-surface">

        {isComplete ? (
          <div style={{ textAlign: "center" }}>
            <h2>🎉 Mission Complete!</h2>
            <p>Score: {score}</p>

            <button onClick={reset}>
              Restart Mission
            </button>
          </div>

        ) : (
          <>
            {currentItem && (
              <LessonRenderer
                item={currentItem}
                onAnswer={answer}
              />
            )}
          </>
        )}

      </div>
    </div>
  );
}