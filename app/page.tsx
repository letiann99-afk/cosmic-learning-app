"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getProgress } from "@/lib/progress";

export default function CosmicHubPage() {
  const [stars, setStars] = useState(0);

  useEffect(() => {
    setStars(getProgress().starsEarned);
  }, []);

  const branches = [
    { title: "Letters Galaxy", emoji: "🔤", route: "/activity/branch/letters", color: "from-purple-500 to-indigo-600" },
    { title: "Numbers Nebula", emoji: "🔢", route: "/activity/branch/numbers", color: "from-amber-400 to-orange-500" },
    { title: "Colors World", emoji: "🎨", route: "/activity/branch/colors", color: "from-pink-500 to-rose-600" },
    { title: "Opposites Orbit", emoji: "⚖️", route: "/activity/branch/opposites", color: "from-teal-400 to-emerald-600" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">

      {/* STAR HUD */}
      <div className="fixed top-4 right-4 bg-black/50 px-4 py-2 rounded-full border border-yellow-400">
        ⭐ {stars} Stars
      </div>

      <h1 className="text-4xl font-black text-center mb-8">
        🌌 Cosmic Learning Hub
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
        {branches.map((b) => (
          <Link
            key={b.title}
            href={b.route}
            className={`
  p-6 rounded-3xl text-center font-black text-xl
  bg-gradient-to-br ${b.color}

  border border-white/20

  shadow-[0_0_35px_rgba(168,85,247,0.45)]

  transition-all duration-300

  hover:scale-110
  hover:shadow-[0_0_80px_rgba(168,85,247,1)]
`}
          >
            <div className="text-5xl mb-2">{b.emoji}</div>
            {b.title}
          </Link>
        ))}
      </div>
    </div>
  );
}