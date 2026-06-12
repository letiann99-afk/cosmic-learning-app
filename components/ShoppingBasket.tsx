"use client";

import { useState } from "react";

interface Props {
  item: string;
  target: number;
  onComplete: () => void;
  setMessage: (msg: string) => void;
}

export default function ShoppingBasket({
  item,
  target,
  onComplete,
  setMessage,
}: Props) {
  const [basket, setBasket] = useState<string[]>([]);

  function addItem() {
    const updated = [...basket, item];
    setBasket(updated);

    const remaining = target - updated.length;

    if (remaining > 0) {
      setMessage(`Good! ${remaining} more to go 👀`);
    }

    if (updated.length === target) {
      setMessage("Perfect count! 🎉");
      onComplete();
    }

    if (updated.length > target) {
      setMessage("Oops! Too many 😅 Try again!");
    }
  }

  function reset() {
    setBasket([]);
    setMessage("Start again!");
  }

  return (
    <div className="space-y-4">

      {/* ITEM BUTTON */}
      <div className="flex justify-center">
        <button
          onClick={addItem}
          className="text-5xl p-6 bg-white rounded-xl shadow hover:scale-105 transition"
        >
          {item}
        </button>
      </div>

      {/* BASKET */}
      <div className="p-4 bg-yellow-100 rounded text-center">
        <h2 className="font-bold">Basket</h2>
        <div className="text-3xl">{basket.join(" ")}</div>
        <p className="text-sm mt-2">
          Count: {basket.length} / {target}
        </p>
      </div>

      {/* RESET */}
      <button
        onClick={reset}
        className="px-4 py-2 bg-red-400 text-white rounded"
      >
        Reset
      </button>
    </div>
  );
}