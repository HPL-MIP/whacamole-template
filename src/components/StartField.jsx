import { useEffect, useRef, useState } from "react";
import { CONFIG, TOTAL_HOLES } from "../constant";
import Hole from "./Hole";
import EndScene from "./EndScene";
import { playSound, stopSound } from "../hooks/useSound";
import { Header } from "./Header";

export default function GameTemplate() {
  const [holes, setHoles] = useState(
    Array(TOTAL_HOLES)
      .fill(null)
      .map(() => ({ active: false, whacked: false })),
  );
  const [remaining, setRemaining] = useState(CONFIG.game.totalHits);
  const [started, setStarted] = useState(false);
  const [won, setWon] = useState(false);
  const [showEndScene, setShowEndScene] = useState(false);
  const intervalRef = useRef(null);
  const hideTimers = useRef({});
  const endSceneTimer = useRef(null);

  const spawnMole = () => {
    const idx = Math.floor(Math.random() * TOTAL_HOLES);
    setHoles((prev) => {
      if (prev[idx].active) return prev;
      playSound("reveal", { volume: 0.6 });
      return prev.map((h, i) =>
        i === idx ? { active: true, whacked: false } : h,
      );
    });
    hideTimers.current[idx] = setTimeout(() => {
      setHoles((prev) =>
        prev.map((h, i) => (i === idx ? { active: false, whacked: false } : h)),
      );
    }, CONFIG.game.hideDelay);
  };

  const startGame = () => {
    setRemaining(CONFIG.game.totalHits);
    setWon(false);
    setShowEndScene(false);
    clearTimeout(endSceneTimer.current);
    setHoles(
      Array(TOTAL_HOLES)
        .fill(null)
        .map(() => ({ active: false, whacked: false })),
    );
    setStarted(true);
  };

  useEffect(() => {
    if (!started || won) return;
    intervalRef.current = setInterval(spawnMole, CONFIG.game.spawnInterval);
    return () => clearInterval(intervalRef.current);
  }, [started, won]);

  useEffect(() => {
    if (!won) return;
    playSound("endscene", { volume: 0.8 });
    endSceneTimer.current = setTimeout(() => setShowEndScene(true), 3000);
    return () => {
      clearTimeout(endSceneTimer.current);
      stopSound("endscene");
    };
  }, [won]);

  const handleWhack = (idx) => {
    if (!holes[idx].active || holes[idx].whacked) return;
    playSound("click", { volume: 1 });
    setHoles((prev) =>
      prev.map((h, i) => (i === idx ? { ...h, whacked: true } : h)),
    );
    clearTimeout(hideTimers.current[idx]);
    setTimeout(() => {
      setHoles((prev) =>
        prev.map((h, i) => (i === idx ? { active: false, whacked: false } : h)),
      );
    }, 300);

    setRemaining((r) => {
      const next = r - 1;
      if (next <= 0) {
        setWon(true);
        setStarted(false);
        clearInterval(intervalRef.current);
        return 0;
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col w-full max-w-sm mx-auto border border-gray-200 rounded-xl overflow-hidden">
      <Header />

      {!showEndScene && (
        <div className="flex flex-col items-center justify-center px-4 py-4 border-b border-gray-200 text-center">
          <div className="flex items-center justify-center gap-2">
            <p className="text-2xl font-extrabold tracking-wide leading-none">
              {CONFIG.subtitle.line1}
            </p>
            <p
              className="text-4xl font-extrabold leading-none tabular-nums transition-all duration-150"
              style={{ color: "#4ecdc4" }}
            >
              {remaining}
            </p>
          </div>
          <p className="text-3xl font-extrabold italic leading-tight mt-0.5">
            {CONFIG.subtitle.line2}
          </p>
        </div>
      )}

      {showEndScene ? (
        <EndScene onPlayAgain={startGame} />
      ) : (
        <div className="flex flex-col items-center gap-4 px-4 py-6">

          <div className="grid grid-cols-3 gap-4 w-full">
            {holes.map((hole, i) => (
              <Hole
                key={i}
                active={hole.active}
                whacked={hole.whacked}
                onClick={() => handleWhack(i)}
              />
            ))}
          </div>

          {won ? (
            <p className="text-sm font-bold tracking-widest text-gray-500 uppercase animate-pulse">
              Get ready… 🎉
            </p>
          ) : !started ? (
            <button
              onClick={startGame}
              className="px-6 py-2 rounded-full border border-gray-900 text-xs font-bold tracking-widest uppercase"
            >
              Tap to Start
            </button>
          ) : (
            <p className="text-xs tracking-widest text-gray-400 uppercase">
              Tap to Hit
            </p>
          )}

        </div>
      )}

      {/* ── CTA BUTTON ── */}
      <div className="px-4 py-4 border-t border-gray-200">
        <a
          href={CONFIG.cta.href}
          className="block w-full text-center bg-gray-900 text-white text-sm font-bold tracking-widest py-4 rounded-lg uppercase"
        >
          {CONFIG.cta.label}
        </a>
      </div>

    </div>
  );
}