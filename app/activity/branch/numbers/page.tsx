"use client";

export default function NumbersPage() {
  const numbers = [
    "1️⃣","2️⃣","3️⃣","4️⃣","5️⃣",
    "6️⃣","7️⃣","8️⃣","9️⃣","🔟"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-400 to-orange-600 p-6">
      <h1 className="text-5xl font-black text-center text-white mb-8">
        🔢 Numbers Nebula
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
        {numbers.map((num) => (
          <div
            key={num}
            className="
              bg-white
              rounded-3xl
              p-8
              text-center
              shadow-xl
            "
          >
            <div className="text-6xl">
              {num}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}