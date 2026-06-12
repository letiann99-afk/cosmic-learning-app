import React, { useState } from "react";

export default function LessonCard({
  value,
  onClick,
}: {
  value: string | number;
  onClick?: () => void;
}) {
  const [isPopping, setIsPopping] = useState(false);

  const clickSound =
    typeof Audio !== "undefined" ? new Audio("/sounds/click.mp3") : null;
  return (
    <button
      className={`
      group relative overflow-hidden
      rounded-2xl p-5 letter-tile
      bg-white/5 border border-white/10
      transition-all duration-300 ease-out
      hover:-translate-y-2 hover:scale-[1.03]
      hover:shadow-[0_10px_40px_rgba(0,0,0,0.4)]
      hover:border-white/20 ${isPopping ? "animate-pop" : ""}
      `}
      onClick={() => {
  if (clickSound) {
    clickSound.currentTime = 0;
    clickSound.play();
  }

  setIsPopping(true);
  setTimeout(() => setIsPopping(false), 300);

  onClick?.();
}}
    >
      {/* ✨ GLOW */}
      <div
        className="
        absolute inset-0
        bg-gradient-to-r from-cyan-400/0 via-cyan-300/10 to-purple-400/0
        opacity-0 group-hover:opacity-100
        blur-xl
        transition-all duration-500
        "
      />

      {/* ✨ SHINE */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div
          className="
          absolute top-0 left-[-100%]
          h-full w-1/2
          bg-gradient-to-r from-transparent via-white/20 to-transparent
          rotate-12
          group-hover:left-[120%]
          transition-all duration-700 ease-out
          "
        />
      </div>

      {/* ⭐ CONTENT (ONLY ONCE) */}
      <div className="relative z-10">
        <span className="inline-block transition-transform duration-300 group-hover:scale-110 group-hover:rotate-2">
          {value}
        </span>
      </div>
    </button>
  );
}