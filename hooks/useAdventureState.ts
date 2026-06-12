import { useState } from "react";

export type World = "space" | "captain" | "astro";

export function useAdventureState(initialWorld: World = "space") {
  const [world, setWorld] = useState<World>(initialWorld);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [status, setStatus] =
    useState<"idle" | "active" | "success" | "wrong" | "complete">("idle");

  const levelSize = 10;

  function start(newWorld: World) {
    setWorld(newWorld);
    setIndex(0);
    setScore(0);
    setStatus("active");
  }

  function answer(selected: string | number, correctValue: string | number) {
    if (status === "complete") return;

    if (selected === correctValue) {
      setScore((s) => s + 1);
      setStatus("success");

      setTimeout(() => {
        const next = index + 1;

        if (next >= levelSize) {
          setStatus("complete");
        } else {
          setIndex(next);
          setStatus("active");
        }
      }, 400);
    } else {
      setStatus("wrong");

      setTimeout(() => {
        setStatus("active");
      }, 500);
    }
  }

  function reset() {
    setIndex(0);
    setScore(0);
    setStatus("idle");
  }

  return {
    world,
    index,
    score,
    status,
    levelSize,
    start,
    answer,
    reset,
  };
}