/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RefreshCw, Trophy, HelpCircle, CheckCircle2, AlertCircle } from "lucide-react";
import { WORD_PUZZLES, WordPuzzleChallenge } from "../types";

export default function ArcadeGames() {
  const [activeGame, setActiveGame] = useState<"flappy" | "puzzle">("flappy");

  // --- GAME 2: WORD PUZZLE STATES ---
  const [puzzleIdx, setPuzzleIdx] = useState<number>(0);
  const [userGuess, setUserGuess] = useState<string>("");
  const [puzzleScore, setPuzzleScore] = useState<number>(0);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [puzzleResult, setPuzzleResult] = useState<"correct" | "incorrect" | null>(null);

  const activePuzzle = WORD_PUZZLES[puzzleIdx];

  const handlePuzzleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userGuess.trim().toUpperCase() === activePuzzle.answer.toUpperCase()) {
      setPuzzleResult("correct");
      setPuzzleScore((prev) => prev + 10);
    } else {
      setPuzzleResult("incorrect");
    }
  };

  const handleNextPuzzle = () => {
    setPuzzleIdx((prev) => (prev + 1) % WORD_PUZZLES.length);
    setUserGuess("");
    setShowHint(false);
    setPuzzleResult(null);
  };

  // --- GAME 1: FLAPPY HEART CANVAS STATES ---
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [flappyPlaying, setFlappyPlaying] = useState<boolean>(false);
  const [flappyGameOver, setFlappyGameOver] = useState<boolean>(false);
  const [flappyScore, setFlappyScore] = useState<number>(0);
  const [flappyHighScore, setFlappyHighScore] = useState<number>(0);

  // Game variable references
  const gameStateRef = useRef({
    heartY: 150,
    heartVelocity: 0,
    gravity: 0.28,
    jump: -5.8,
    obstacles: [] as { x: number; top: number; bottom: number; passed: boolean; label: string }[],
    collectibles: [] as { x: number; y: number; collected: boolean; label: string; symbol: string }[],
    width: 480,
    height: 320,
    frameCount: 0,
    score: 0
  });

  // Load High Score
  useEffect(() => {
    const savedHighScore = localStorage.getItem("tisi_flappy_high_score");
    if (savedHighScore) {
      setFlappyHighScore(parseInt(savedHighScore, 10));
    }
  }, []);

  // Jump Action
  const triggerFlappyJump = () => {
    if (!flappyPlaying) {
      if (flappyGameOver) {
        // Reset game
        resetFlappyGame();
      }
      setFlappyPlaying(true);
    }
    gameStateRef.current.heartVelocity = gameStateRef.current.jump;
  };

  const resetFlappyGame = () => {
    gameStateRef.current = {
      heartY: 150,
      heartVelocity: 0,
      gravity: 0.28,
      jump: -5.8,
      obstacles: [],
      collectibles: [],
      width: 480,
      height: 320,
      frameCount: 0,
      score: 0
    };
    setFlappyScore(0);
    setFlappyGameOver(false);
    setFlappyPlaying(false);
  };

  // Main Canvas loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const obstacleLabels = ["Stress", "Exams", "Soil Mech", "Drafting", "Cal 3", "Bad Hair Day"];
    const collectibleSymbols = [
      { label: "Premium Wig 👩‍🦰", symbol: "👩‍🦰" },
      { label: "Compliment 💖", symbol: "💖" },
      { label: "Cocoa Pod 🌾", symbol: "🌾" },
      { label: "Sweet Kiss 😘", symbol: "😘" }
    ];

    const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      ctx.save();
      ctx.fillStyle = "#c46d5c"; // Rose gold-500
      ctx.shadowColor = "rgba(196, 109, 92, 0.4)";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(x, y + size / 4);
      ctx.quadraticCurveTo(x, y, x - size / 2, y);
      ctx.quadraticCurveTo(x - size, y, x - size, y + size / 3);
      ctx.quadraticCurveTo(x - size, y + (size * 2) / 3, x, y + size);
      ctx.quadraticCurveTo(x + size, y + (size * 2) / 3, x + size, y + size / 3);
      ctx.quadraticCurveTo(x + size, y, x + size / 2, y);
      ctx.quadraticCurveTo(x, y, x, y + size / 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const updateGame = () => {
      const g = gameStateRef.current;

      if (flappyPlaying && !flappyGameOver) {
        g.frameCount++;
        
        // Apply Physics
        g.heartVelocity += g.gravity;
        g.heartY += g.heartVelocity;

        // Ground/ceiling bounds
        if (g.heartY > g.height - 25 || g.heartY < 10) {
          triggerGameOver();
        }

        // Spawn Obstacles (every 110 frames)
        if (g.frameCount % 110 === 0) {
          const gap = 110;
          const minHeight = 40;
          const maxHeight = g.height - gap - minHeight;
          const topHeight = minHeight + Math.floor(Math.random() * (maxHeight - minHeight));
          const label = obstacleLabels[Math.floor(Math.random() * obstacleLabels.length)];
          
          g.obstacles.push({
            x: g.width,
            top: topHeight,
            bottom: g.height - topHeight - gap,
            passed: false,
            label: label
          });

          // Spawn a collectible in the gap 40% of the time
          if (Math.random() < 0.5) {
            const coin = collectibleSymbols[Math.floor(Math.random() * collectibleSymbols.length)];
            g.collectibles.push({
              x: g.width + 40,
              y: topHeight + gap / 2 + (Math.random() * 30 - 15),
              collected: false,
              label: coin.label,
              symbol: coin.symbol
            });
          }
        }

        // Move & update obstacles
        for (let i = g.obstacles.length - 1; i >= 0; i--) {
          const obs = g.obstacles[i];
          obs.x -= 2.2; // scroll speed

          // Check pass for scoring
          if (!obs.passed && obs.x < 100) {
            obs.passed = true;
            g.score += 5;
            setFlappyScore(g.score);
          }

          // Check collisions with player
          // Heart hitbox is roughly center x=100, y=heartY, radius=12
          const playerRadius = 10;
          if (
            100 + playerRadius > obs.x &&
            100 - playerRadius < obs.x + 45
          ) {
            // horizontal overlap
            if (g.heartY - playerRadius < obs.top || g.heartY + playerRadius > g.height - obs.bottom) {
              triggerGameOver();
            }
          }

          // Delete offscreen
          if (obs.x < -60) {
            g.obstacles.splice(i, 1);
          }
        }

        // Move & update collectibles
        for (let j = g.collectibles.length - 1; j >= 0; j--) {
          const col = g.collectibles[j];
          col.x -= 2.2;

          // Collision check
          const dist = Math.hypot(col.x - 100, col.y - g.heartY);
          if (!col.collected && dist < 22) {
            col.collected = true;
            g.score += 15; // Bonus points!
            setFlappyScore(g.score);
            g.collectibles.splice(j, 1);
          } else if (col.x < -40) {
            g.collectibles.splice(j, 1);
          }
        }
      }

      // Drawing
      ctx.clearRect(0, 0, g.width, g.height);

      // Draw Grid / Stars Background
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, g.width, g.height);

      // Starry background highlights
      ctx.fillStyle = "rgba(196, 109, 92, 0.1)";
      for (let s = 0; s < 5; s++) {
        const sx = (g.frameCount * 0.2 + s * 100) % g.width;
        const sy = (s * 70) % g.height;
        ctx.fillRect(sx, sy, 2, 2);
      }

      // Draw Obstacles
      for (const obs of g.obstacles) {
        ctx.save();
        // Gradient for obstacles
        const grad = ctx.createLinearGradient(obs.x, 0, obs.x + 45, 0);
        grad.addColorStop(0, "#1e293b");
        grad.addColorStop(1, "#0f172a");
        ctx.fillStyle = grad;
        ctx.strokeStyle = "rgba(196, 109, 92, 0.3)";
        ctx.lineWidth = 1.5;

        // Top Obstacle
        ctx.fillRect(obs.x, 0, 45, obs.top);
        ctx.strokeRect(obs.x, 0, 45, obs.top);

        // Bottom Obstacle
        ctx.fillRect(obs.x, g.height - obs.bottom, 45, obs.bottom);
        ctx.strokeRect(obs.x, g.height - obs.bottom, 45, obs.bottom);

        // Draw obstacle tag text (e.g. Stress, Exams)
        ctx.fillStyle = "#f87171"; // Soft red
        ctx.font = "bold 9px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(obs.label, obs.x + 22.5, obs.top - 10);
        ctx.fillText(obs.label, obs.x + 22.5, g.height - obs.bottom + 20);
        ctx.restore();
      }

      // Draw Collectibles
      for (const col of g.collectibles) {
        if (!col.collected) {
          ctx.save();
          ctx.font = "14px Arial";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(col.symbol, col.x, col.y);
          ctx.restore();
        }
      }

      // Draw Player Heart
      drawHeart(ctx, 100, g.heartY, 14);

      // Draw UI Text inside canvas
      if (!flappyPlaying && !flappyGameOver) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
        ctx.fillRect(30, 80, g.width - 60, g.height - 160);
        ctx.strokeStyle = "rgba(196, 109, 92, 0.3)";
        ctx.strokeRect(30, 80, g.width - 60, g.height - 160);

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "bold 13px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("FLAPPY HEART: CROWN COLLECTOR! 💖👑", g.width / 2, 115);
        
        ctx.fillStyle = "#94a3b8";
        ctx.font = "10px sans-serif";
        ctx.fillText("Tap 'Space' or click the Screen to fly and help the Heart", g.width / 2, 145);
        ctx.fillText("dodge 'Stress & Exams' to catch 'Wigs & Compliments'! 😘", g.width / 2, 165);
        
        ctx.fillStyle = "#c46d5c";
        ctx.font = "bold 11px sans-serif";
        ctx.fillText("TAP SCREEN TO BEGIN!", g.width / 2, 205);
      }

      if (flappyGameOver) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
        ctx.fillRect(40, 70, g.width - 80, g.height - 140);
        ctx.strokeStyle = "rgba(196, 109, 92, 0.4)";
        ctx.strokeRect(40, 70, g.width - 80, g.height - 140);

        ctx.fillStyle = "#f87171";
        ctx.font = "bold 16px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("UPS! CRITICAL WORKLOAD REACHED! 😂", g.width / 2, 110);
        
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "bold 12px sans-serif";
        ctx.fillText(`Final Score: ${g.score} points`, g.width / 2, 145);
        ctx.fillText(`Your Best: ${localStorage.getItem("tisi_flappy_high_score") || g.score} points`, g.width / 2, 165);
        
        ctx.fillStyle = "#c46d5c";
        ctx.font = "bold 11px sans-serif";
        ctx.fillText("TAP SCREEN TO TRY AGAIN! 😘", g.width / 2, 205);
      }

      animId = requestAnimationFrame(updateGame);
    };

    const triggerGameOver = () => {
      setFlappyGameOver(true);
      setFlappyPlaying(false);
      
      const currentHigh = parseInt(localStorage.getItem("tisi_flappy_high_score") || "0", 10);
      if (gameStateRef.current.score > currentHigh) {
        localStorage.setItem("tisi_flappy_high_score", gameStateRef.current.score.toString());
        setFlappyHighScore(gameStateRef.current.score);
      }
    };

    updateGame();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [flappyPlaying, flappyGameOver]);

  return (
    <div className="space-y-8" id="arcade-games-section">
      {/* Selector tab header */}
      <div className="flex justify-center">
        <div className="flex gap-2 bg-slate-900/60 p-1.5 rounded-xl border border-rose-gold-400/10">
          <button
            id="arcade-game-flappy-tab"
            onClick={() => setActiveGame("flappy")}
            className={`px-5 py-2 rounded-lg text-xs font-sans-montserrat font-semibold tracking-wider flex items-center gap-2 transition cursor-pointer ${
              activeGame === "flappy"
                ? "bg-rose-gold-500 text-white shadow-md shadow-rose-gold-950/25"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span>💖 Flappy Heart Arcade</span>
          </button>
          <button
            id="arcade-game-puzzle-tab"
            onClick={() => setActiveGame("puzzle")}
            className={`px-5 py-2 rounded-lg text-xs font-sans-montserrat font-semibold tracking-wider flex items-center gap-2 transition cursor-pointer ${
              activeGame === "puzzle"
                ? "bg-rose-gold-500 text-white shadow-md shadow-rose-gold-950/25"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span>🧩 Queen's Anagram Puzzle</span>
          </button>
        </div>
      </div>

      {/* Game Stage Area */}
      <div className="max-w-xl mx-auto">
        {activeGame === "flappy" ? (
          /* Flappy Game */
          <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Trophy size={16} className="text-rose-gold-400" />
                Dodge Stress, Gather Wigs!
              </span>
              <div className="flex items-center gap-3">
                <span className="text-[10px] bg-slate-950 px-2.5 py-1 rounded border border-rose-gold-400/15 text-slate-300 font-sans-mono font-bold">
                  Score: {flappyScore}
                </span>
                <span className="text-[10px] bg-slate-950 px-2.5 py-1 rounded border border-rose-gold-400/15 text-rose-gold-300 font-sans-mono font-bold">
                  🏆 Best: {flappyHighScore}
                </span>
              </div>
            </div>

            {/* Canvas Stage */}
            <div className="relative overflow-hidden rounded-xl border border-rose-gold-400/15 bg-slate-950 flex justify-center">
              <canvas
                id="flappy-heart-canvas"
                ref={canvasRef}
                width={480}
                height={320}
                onClick={triggerFlappyJump}
                className="w-full max-w-[480px] aspect-[3/2] cursor-pointer"
              />
            </div>

            <div className="flex justify-between items-center bg-slate-950/40 p-3 rounded-lg border border-rose-gold-400/5">
              <p className="text-[10px] text-slate-400 font-sans-inter leading-relaxed">
                *Pro-Tip: Collect 👩‍🦰 (Wig) and 💖 (Compliment) symbols floating inside gaps for <strong>+15 bonus points</strong>! 😘
              </p>
              <button
                id="restart-flappy-btn"
                onClick={resetFlappyGame}
                className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-rose-gold-400/10 transition cursor-pointer"
              >
                <RefreshCw size={13} />
              </button>
            </div>
          </div>
        ) : (
          /* Word Puzzle Game */
          <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <HelpCircle size={16} className="text-rose-gold-400" />
                Agricultural, Beauty & Faith Anagram
              </span>
              <span className="text-[10px] bg-slate-950 px-2.5 py-1 rounded border border-rose-gold-400/15 text-rose-gold-300 font-sans-mono font-bold">
                Level Score: {puzzleScore} pts
              </span>
            </div>

            <div className="space-y-4 text-center">
              <span className="text-[10px] font-sans-montserrat font-bold uppercase tracking-[0.2em] text-slate-400 block">Scrambled Word:</span>
              <h3 className="font-serif-cinzel text-3xl md:text-4xl text-rose-gold-300 tracking-widest font-bold uppercase animate-pulse select-all">
                {activePuzzle.scrambled}
              </h3>
              
              {showHint ? (
                <p className="text-xs text-slate-300 font-sans-inter max-w-sm mx-auto leading-relaxed italic bg-slate-950/60 p-3 rounded-lg border border-rose-gold-400/5 animate-fadeIn">
                  💡 Hint: {activePuzzle.hint}
                </p>
              ) : (
                <button
                  id="puzzle-show-hint-btn"
                  onClick={() => setShowHint(true)}
                  className="text-[10px] font-sans-montserrat font-bold text-rose-gold-400/80 hover:text-rose-gold-300 uppercase underline cursor-pointer"
                >
                  Need a hint, beautiful? 😘
                </button>
              )}
            </div>

            {/* Answer Box */}
            <form onSubmit={handlePuzzleSubmit} className="space-y-4 max-w-sm mx-auto">
              <input
                id="puzzle-guess-input"
                type="text"
                required
                placeholder="Unscramble here..."
                value={userGuess}
                onChange={(e) => setUserGuess(e.target.value)}
                disabled={puzzleResult === "correct"}
                className="w-full text-center text-sm uppercase font-sans-montserrat font-bold tracking-wider rounded-lg bg-slate-950 border border-rose-gold-400/20 text-white px-4 py-3 focus:border-rose-gold-400/40 focus:outline-none"
              />

              {puzzleResult === "correct" ? (
                <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg text-xs font-sans-inter flex items-center justify-center gap-1.5 animate-fadeIn">
                  <CheckCircle2 size={14} />
                  <span>Correct! You are extremely genius, Queen! Awwn! 😘 +10 Points</span>
                </div>
              ) : puzzleResult === "incorrect" ? (
                <div className="p-3 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-lg text-xs font-sans-inter flex items-center justify-center gap-1.5 animate-fadeIn">
                  <AlertCircle size={14} />
                  <span>Argh! Not quite right. Try again, beautiful lady! Lol! 😂</span>
                </div>
              ) : null}

              <div className="flex gap-2">
                {puzzleResult !== "correct" ? (
                  <button
                    id="puzzle-guess-submit-btn"
                    type="submit"
                    className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-rose-gold-600 to-rose-gold-500 hover:from-rose-gold-500 hover:to-rose-gold-400 text-white font-sans-montserrat text-xs font-bold tracking-wider transition cursor-pointer active:scale-95"
                  >
                    Check Word 💅
                  </button>
                ) : (
                  <button
                    id="puzzle-next-btn"
                    type="button"
                    onClick={handleNextPuzzle}
                    className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-sans-montserrat text-xs font-bold tracking-wider transition cursor-pointer active:scale-95"
                  >
                    Next Puzzle! 😂
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
