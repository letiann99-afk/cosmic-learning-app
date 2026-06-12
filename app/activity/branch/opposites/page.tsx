"use client";

export default function OppositesPage() {
  const pairs = [
    ["🐘 Big", "🐭 Small"],
    ["🔥 Hot", "🧊 Cold"],
    ["⬆️ Up", "⬇️ Down"],
    ["😊 Happy", "😢 Sad"],
    ["🌞 Day", "🌙 Night"],
    ["⚡ Fast", "🐢 Slow"],
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-500 to-emerald-700 p-6">
      <h1 className="text-5xl font-black text-center text-white mb-8">
        ⚖️ Opposites Orbit
      </h1>

      <div className="max-w-3xl mx-auto space-y-4">
        {pairs.map(([left, right]) => (
          <div
            key={left}
            className="bg-white text-slate-900 rounded-3xl p-6 flex justify-between text-2xl font-bold shadow-xl"
          >
            <span>{left}</span>
            <span>↔️</span>
            <span>{right}</span>
          </div>
        ))}
      </div>
    </div>
  );
}