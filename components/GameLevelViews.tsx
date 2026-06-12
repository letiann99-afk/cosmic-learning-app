"use client";
import React, { useState, useRef, useEffect } from "react";
import { getLetterData } from "@/data/letters";
export function completeLesson(lessonId: string) {
  // ...
}
interface GameLevelViewsProps {
  lessonId: string;
  letter: string;
  mode: "sound" | "trace" | "vocabulary";
  onPlayAudio?: (path: string) => void;
}

export default function GameLevelViews({ lessonId, letter, mode, onPlayAudio }: GameLevelViewsProps) {
  const data = getLetterData(letter);
  const [isCompleted, setIsCompleted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawing = useRef(false);

  // Trigger win state and save gold star progress
  const triggerWin = () => {
    if (!isCompleted) {
      setIsCompleted(true);
      completeLesson(lessonId); // 💾 Save star locally in browser
      
      // Play celebration feedback sound if audio engine is connected
      if (onPlayAudio) {
        onPlayAudio("/sounds/victory.mp3");
      } else {
        try {
          new Audio("/sounds/victory.mp3").play().catch(() => {});
        } catch (e) {}
      }
    }
  };

  // 🔊 GAME 1: Sound Interaction Setup
  const handleSoundTap = () => {
    if (onPlayAudio) {
      onPlayAudio(data.audioPath);
    } else {
      try {
        new Audio(data.audioPath).play().catch(() => {});
      } catch (e) {}
    }
    triggerWin();
  };

  // ✍️ GAME 2: HTML5 Canvas Letter Tracing Setup
  useEffect(() => {
    if (mode !== "trace" || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Reset Canvas and draw light shadow guide letter for child to trace over
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "bold 160px sans-serif";
    ctx.fillStyle = "#E2E8F0";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(data.letter, canvas.width / 2, canvas.height / 2);

    ctx.strokeStyle = "#4F46E5"; // Indigo brush color
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
  }, [mode, data.letter]);

  const startTracing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    isDrawing.current = true;
    draw(e);
  };

  const stopTracing = () => {
    isDrawing.current = false;
    // Auto-trigger completion after child picks up brush trace pointer gesture
    triggerWin();
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Support both desktop mouse moving and mobile touch gestures
    const rect = canvas.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  // 🔲 SUCCESS CELEBRATION VIEW OVERLAY
  if (isCompleted) {
    return (
      <div className="text-center p-8 bg-slate-900 border-4 border-amber-400 rounded-3xl max-w-sm mx-auto shadow-2xl animate-bounce">
        <span className="text-6xl block">⭐</span>
        <h3 className="text-2xl font-black text-amber-400 mt-4">Great Job!</h3>
        <p className="text-slate-300 font-medium mt-1">You earned 1 gold star medal!</p>
        <p className="text-xs text-slate-500 mt-4">Quit or change activities to track your new high score!</p>
      </div>
    );
  }

  // 🎭 SECTOR MODE ROUTER RENDER LOOP SWITCH
  switch (mode) {
    case "sound":
      return (
        <div className="text-center space-y-6">
          <p className="text-slate-300 font-bold text-lg">Tap the giant bubble to speak the letter sound!</p>
          <button
            onClick={handleSoundTap}
            className={`w-44 h-44 rounded-full bg-gradient-to-br ${data.colorTheme}
text-white font-black text-7xl flex flex-col items-center justify-center

border-4 border-white/20
shadow-[0_0_35px_rgba(168,85,247,0.5)]
shadow-[0_0_35px_rgba(168,85,247,0.5)]

transition-all duration-300

hover:scale-110
hover:shadow-[0_0_50px_rgba(168,85,247,0.8)]

active:scale-95`}
          >
            {data.letter}
            <span className="text-2xl mt-1 block">🔊</span>
          </button>
        </div>
      );

    case "trace":
      return (
        <div className="text-center space-y-4">
          <p className="text-slate-300 font-bold text-lg">Follow the lines to trace Letter {data.letter}!</p>
          <canvas
            ref={canvasRef}
            width={300}
            height={300}
            onMouseDown={startTracing}
            onMouseUp={stopTracing}
            onMouseMove={draw}
            onTouchStart={startTracing}
            onTouchEnd={stopTracing}
            onTouchMove={draw}
            className="mx-auto bg-white rounded-2xl border-4 border-indigo-400 cursor-crosshair shadow-inner"
          />
        </div>
      );

    case "vocabulary":
      return (
        <div className="text-center space-y-6">
          <p className="text-slate-300 font-bold text-lg">Tap the item starting with Letter {data.letter}!</p>
          <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
            {/* Winning correct configuration entry card selection */}
            <button
              onClick={triggerWin}
              className="
p-6
bg-slate-800
border-2 border-slate-700

rounded-2xl
text-center
group

transition-all duration-300

hover:scale-105
hover:border-emerald-400
hover:shadow-[0_0_35px_rgba(34,197,94,0.8)]
"
            >
              <span className="text-5xl block transform group-hover:scale-110 transition-transform">{data.emoji}</span>
              <span className="text-xl font-black block text-slate-100 mt-3">{data.word}</span>
            </button>

            {/* Distractor fallback decoy entry card card selection */}
            <button
              onClick={() => alert("Try again! Look closely! 😉")}
              className="
p-6
bg-slate-800
border-2 border-slate-700

rounded-2xl
text-center
group

transition-all duration-300

hover:scale-105
hover:border-rose-400
hover:shadow-[0_0_35px_rgba(244,63,94,0.8)]
"
            >
              <span className="text-5xl block transform group-hover:scale-110 transition-transform">🚀</span>
              <span className="text-xl font-black block text-slate-100 mt-3">Rocket</span>
            </button>
          </div>
        </div>
      );

    default:
      return <div className="text-slate-400">Loading learning canvas...</div>;
  }
}
