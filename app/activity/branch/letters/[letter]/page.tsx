"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getLetterData } from "@/data/letters";
import { getProgress, saveProgress } from "@/lib/progress";

export default function LetterGamePage() {
const params = useParams();
const router = useRouter();

const letter = params?.letter as string;
const data = getLetterData(letter);

const [step, setStep] = useState(1);

const play = (src: string) => {
const audio = new Audio(src);
audio.play();
};

useEffect(() => {
const speech = new SpeechSynthesisUtterance(
`${data.letter} is for ${data.word}`
);

```
speech.rate = 0.9;
speech.pitch = 1.1;

window.speechSynthesis.cancel();
window.speechSynthesis.speak(speech);

return () => {
  window.speechSynthesis.cancel();
};
```

}, [data.letter, data.word]);

const finish = () => {
const progress = getProgress();

```
saveProgress({
  starsEarned: progress.starsEarned + 1,
});

play("/sounds/great-job.mp3");

const alphabet = "abcdefghijklmnopqrstuvwxyz";
const currentIndex = alphabet.indexOf(letter.toLowerCase());

setTimeout(() => {
  if (currentIndex < 25) {
    const nextLetter = alphabet[currentIndex + 1];
    router.push(`/letters/${nextLetter}`);
  } else {
    router.push("/");
  }
}, 1000);
```

};

return (
<div
className={`min-h-screen p-6 text-center bg-gradient-to-b ${data.colorTheme}`}
> <h1 className="text-7xl font-black text-white drop-shadow-lg">
{data.letter} </h1>

```
  <p className="text-2xl text-white mt-2 font-semibold">
    {data.word} {data.emoji}
  </p>

  <div className="mt-10 bg-white/95 rounded-3xl p-6 max-w-md mx-auto shadow-2xl">
    {step === 1 && (
      <div>
        <div className="text-8xl font-black text-indigo-600">
          {data.letter}
        </div>

        <p className="mt-3 font-bold text-slate-700">
          {data.letter} is for {data.word}
        </p>
      </div>
    )}

    {step === 2 && (
      <button
        onClick={() => play(data.audioPath)}
        className="px-6 py-3 rounded-xl font-bold text-white bg-indigo-600"
      >
        🔊 Hear It
      </button>
    )}

    {step === 3 && (
      <div>
        <p className="font-bold mb-4">
          Tap the correct picture:
        </p>

        {[
          data,
          { letter: "X", word: "Xylophone", emoji: "🎵" },
          { letter: "B", word: "Ball", emoji: "⚽" },
        ].map((o, i) => (
          <button
            key={i}
            onClick={() => {
              if (o.letter === data.letter) {
                setStep(4);
              } else {
                alert("❌ Try Again");
              }
            }}
            className="w-full mb-3 p-4 rounded-2xl border shadow"
          >
            <div className="text-3xl">{o.emoji}</div>
            <div>{o.word}</div>
          </button>
        ))}
      </div>
    )}

    {step === 4 && (
      <div>
        <div className="text-8xl font-black text-indigo-600">
          {data.letter}
        </div>

        <p className="mt-4">
          Trace it ✏️
        </p>

        <button
          onClick={() => setStep(5)}
          className="mt-4 px-6 py-3 bg-indigo-600 text-white rounded-xl"
        >
          Done Tracing
        </button>
      </div>
    )}

    {step === 5 && (
      <div>
        <h2 className="text-2xl font-black text-green-600">
          🎉 Great Job!
        </h2>

        <button
          onClick={finish}
          className="mt-5 px-6 py-3 rounded-xl font-bold text-white bg-green-500"
        >
          Next Letter →
        </button>
      </div>
    )}
  </div>

  <div className="flex gap-3 justify-center mt-6">
    <button
      onClick={() => setStep((s) => Math.max(1, s - 1))}
      className="px-4 py-2 bg-white rounded-xl"
    >
      Back
    </button>

    <button
      onClick={() => setStep((s) => Math.min(5, s + 1))}
      className="px-4 py-2 bg-indigo-600 text-white rounded-xl"
    >
      Next
    </button>
  </div>
</div>
```

);
}
