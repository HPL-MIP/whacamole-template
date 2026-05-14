import React from "react";
import { CONFIG } from "../constant";

export default function EndScene({ onPlayAgain }) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 px-4 py-10 text-center">
        
      {/* Icon */}
      <div className="text-6xl">🎉</div>

      {/* Message */}
      <div className="flex flex-col gap-1">
        <p className="text-2xl font-extrabold tracking-wide">YOU DID IT!</p>
        <p
          className="text-3xl font-extrabold italic"
          style={{ color: "#4ecdc4" }}
        >
          {CONFIG.subtitle.line2}
        </p>
        <p className="text-sm text-gray-400 mt-2 tracking-wide">
          You've unlocked your reward 🎁
        </p>
      </div>

      <button
        onClick={onPlayAgain}
        className="px-8 py-3 rounded-full border-2 border-gray-900 text-sm font-bold tracking-widest uppercase hover:bg-gray-100 transition-colors"
      >
        Play Again
      </button>
    </div>
  );
}
