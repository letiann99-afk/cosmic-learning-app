"use client";

import Link from "next/link";
import { lettersData } from "@/data/letters";

export default function LettersGalaxyPage() {
  const letters = Object.values(lettersData);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <header className="text-center mb-10">
        <h1 className="text-5xl font-black bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent">
          🔤 Letters Galaxy
        </h1>

        <p className="text-slate-400 mt-3">
          Choose a letter to begin your adventure.
        </p>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
        {letters.map((item) => (
          <Link
            key={item.letter}
            href={`/activity/branch/letters/${item.letter.toLowerCase()}`}
            className={`
              group rounded-3xl p-6
              bg-gradient-to-br ${item.colorTheme}
              text-center
              hover:scale-105
              transition-all duration-300
              shadow-lg
            `}
          >
            <div className="text-5xl mb-2 group-hover:scale-125 transition-transform">
              {item.emoji}
            </div>

            <div className="text-3xl font-black">
              {item.letter}
            </div>

            <div className="text-sm opacity-90">
              {item.word}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}