"use client";

export default function ColorsPage() {
  const colors = [
    { name: "Red", emoji: "🔴", bg: "bg-red-500" },
    { name: "Blue", emoji: "🔵", bg: "bg-blue-500" },
    { name: "Green", emoji: "🟢", bg: "bg-green-500" },
    { name: "Yellow", emoji: "🟡", bg: "bg-yellow-400" },
    { name: "Purple", emoji: "🟣", bg: "bg-purple-500" },
    { name: "Orange", emoji: "🟠", bg: "bg-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-500 to-rose-700 p-6">
      <h1 className="text-5xl font-black text-center text-white mb-8">
        🎨 Colors World
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {colors.map((color) => (
          <div
            key={color.name}
            className={`${color.bg} rounded-3xl p-8 text-center shadow-xl`}
          >
            <div className="text-6xl mb-3">
              {color.emoji}
            </div>

            <div className="text-2xl font-black text-white">
              {color.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}