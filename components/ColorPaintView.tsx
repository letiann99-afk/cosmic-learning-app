"use client";

import { useState } from "react";

interface ColorPaintProps {
  options: string[];
  colorRules?: Record<string, string>;
  onComplete: () => void;
  setMessage: (msg: string) => void;
}

export default function ColorPaintView({ options, colorRules, onComplete, setMessage }: ColorPaintProps) {
  const [activeBrush, setActiveBrush] = useState<string | null>(null);
  const [paintedMap, setPaintedMap] = useState<Record<number, string>>({});

  function handleTilePaint(idx: number, letter: string) {
  if (!activeBrush) {
    setMessage("👉 Tap a crayon color at the bottom first!");
    return;
  }

  const expectedHex = colorRules?.[letter];

  if (!expectedHex || activeBrush === expectedHex) {
    const updated = { ...paintedMap, [idx]: activeBrush };
    setPaintedMap(updated);

    setMessage("🎨 Beautiful painting!");

    if (Object.keys(updated).length === options.length) {
      onComplete();
    }
  } else {
    setMessage("❌ Try another color crayon for that letter!");
  }
}

  return (
    <div style={{ maxWidth: 500, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, background: "white", padding: 30, borderRadius: 28, boxShadow: "0 8px 24px rgba(0,0,0,0.04)" }}>
        {options.map((letter, idx) => {
          const tileColor = paintedMap[idx] || "#f0f4f8";
          return (
            <button key={idx} onClick={() => handleTilePaint(idx, letter)} style={{ background: tileColor, color: "#111111", fontSize: 54, padding: "30px 10px", border: "4px solid #111111", borderRadius: 20, cursor: "pointer", fontWeight: "900" }}>
              {letter}
            </button>
          );
        })}
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 25, marginTop: 35, background: "white", padding: 15, borderRadius: 50, boxShadow: "0 6px 15px rgba(0,0,0,0.04)" }}>
        <button onClick={() => setActiveBrush("#ff4d4d")} style={{ border: activeBrush === "#ff4d4d" ? "5px solid #111" : "none", background: "#ff4d4d", width: 60, height: 60, borderRadius: "50%", cursor: "pointer", fontSize: 24 }}>🖍️</button>
        <button onClick={() => setActiveBrush("#3b82f6")} style={{ border: activeBrush === "#3b82f6" ? "5px solid #111" : "none", background: "#3b82f6", width: 60, height: 60, borderRadius: "50%", cursor: "pointer", fontSize: 24 }}>🖍️</button>
        <button onClick={() => setActiveBrush("#10b981")} style={{ border: activeBrush === "#10b981" ? "5px solid #111" : "none", background: "#10b981", width: 60, height: 60, borderRadius: "50%", cursor: "pointer", fontSize: 24 }}>🖍️</button>
      </div>
    </div>
  );
}