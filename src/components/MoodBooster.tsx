/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sparkles, Smile, Heart, RefreshCw, HelpCircle } from "lucide-react";
import { TEASING_COMPLIMENTS, FUNNY_JOKES, TeasingCompliment, FunnyJoke } from "../types";

export default function MoodBooster() {
  const [compliment, setCompliment] = useState<TeasingCompliment>(TEASING_COMPLIMENTS[0]);
  const [activeJokeIndex, setActiveJokeIndex] = useState<number>(0);
  const [showAnswer, setShowAnswer] = useState<boolean>(false);
  const [giggleCount, setGiggleCount] = useState<number>(0);

  const getNewCompliment = () => {
    const currentIndex = TEASING_COMPLIMENTS.indexOf(compliment);
    let nextIndex = Math.floor(Math.random() * TEASING_COMPLIMENTS.length);
    if (nextIndex === currentIndex && TEASING_COMPLIMENTS.length > 1) {
      nextIndex = (nextIndex + 1) % TEASING_COMPLIMENTS.length;
    }
    setCompliment(TEASING_COMPLIMENTS[nextIndex]);
  };

  const getNewJoke = () => {
    setActiveJokeIndex((prev) => (prev + 1) % FUNNY_JOKES.length);
    setShowAnswer(false);
  };

  const handleGiggle = () => {
    setGiggleCount((prev) => prev + 1);
  };

  return (
    <div className="space-y-8" id="mood-booster-section">
      {/* Absolute Header Quote / Constant Anchor */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 p-8 border border-rose-gold-400/25 shadow-lg shadow-rose-gold-950/5">
        <div className="absolute top-0 right-0 p-3 opacity-10">
          <Heart size={140} className="text-rose-gold-400 fill-rose-gold-400" />
        </div>
        <div className="relative z-10 text-center space-y-4">
          <p className="text-xs font-sans-montserrat tracking-[0.25em] text-rose-gold-300 uppercase font-semibold">
            Eyram's Life Anchor
          </p>
          <h2 className="font-serif-cinzel text-2xl md:text-3xl lg:text-4xl text-rose-gold-100 tracking-wider font-bold">
            &ldquo;Know God, Know Peace. No God, No Peace.&rdquo;
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-rose-gold-400 to-transparent mx-auto"></div>
          <p className="text-slate-300 text-sm md:text-base font-sans-inter max-w-2xl mx-auto leading-relaxed italic">
            Eyram, never forget that you are an incredibly smart, wise, beautiful, cool, and highly favored child of God. You carry a unique grace that shines everywhere you go! 👑✨
          </p>
        </div>
      </div>

      {/* Grid of Teasing and Jokes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Teasing Compliment Generator */}
        <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Sparkles size={16} className="text-rose-gold-400 animate-pulse" />
                Lovingly Teasing You
              </span>
              <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
                Queen Vibe 💅
              </span>
            </div>
            
            <h3 className="font-serif-cormorant text-2xl text-slate-100 leading-tight">
              Looking for a smile, beautiful Eyram?
            </h3>
            
            <div className="p-4 rounded-xl bg-slate-950/50 border border-rose-gold-400/5 min-h-[110px] flex flex-col justify-center">
              <p className="text-slate-200 text-base font-sans-inter leading-relaxed italic">
                &ldquo;{compliment.text}&rdquo;
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-2">
            <p className="text-xs text-slate-400 font-sans-inter">
              You are officially precious! {compliment.emoji}
            </p>
            <button
              id="get-compliment-btn"
              onClick={getNewCompliment}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-rose-gold-600 to-rose-gold-500 hover:from-rose-gold-500 hover:to-rose-gold-400 text-white font-sans-montserrat text-xs font-medium tracking-wider flex items-center gap-2 transition duration-300 shadow-md active:scale-95 cursor-pointer"
            >
              <RefreshCw size={12} />
              Tease Me! 😘
            </button>
          </div>
        </div>

        {/* Giggles Zone Jokes */}
        <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Smile size={16} className="text-rose-gold-400" />
                The Giggles Zone
              </span>
              <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
                Wig & Nose Humor 😂
              </span>
            </div>

            <h3 className="font-serif-cormorant text-2xl text-slate-100 leading-tight">
              A quick laugh for the Cutie...
            </h3>

            <div className="p-4 rounded-xl bg-slate-950/50 border border-rose-gold-400/5 min-h-[110px] flex flex-col justify-center space-y-3">
              <p className="text-slate-200 text-sm md:text-base font-sans-inter font-medium leading-relaxed">
                Q: {FUNNY_JOKES[activeJokeIndex].setup}
              </p>
              {showAnswer ? (
                <p className="text-rose-gold-300 text-sm md:text-base font-sans-inter italic leading-relaxed border-t border-rose-gold-400/10 pt-2 animate-fadeIn">
                  A: {FUNNY_JOKES[activeJokeIndex].punchline}
                </p>
              ) : (
                <button
                  id="reveal-joke-btn"
                  onClick={() => setShowAnswer(true)}
                  className="text-xs text-rose-gold-400/80 hover:text-rose-gold-300 font-sans-inter font-semibold transition flex items-center gap-1.5 cursor-pointer py-1"
                >
                  <HelpCircle size={14} />
                  Click to reveal answer... Lol! 😉
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2">
              <button
                id="giggle-counter-btn"
                onClick={handleGiggle}
                className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-slate-100 text-xs font-sans-inter flex items-center gap-1.5 transition active:scale-95 cursor-pointer border border-rose-gold-400/5"
              >
                <span>🤣 Giggle!</span>
                {giggleCount > 0 && (
                  <span className="bg-rose-gold-500/20 text-rose-gold-300 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                    {giggleCount}
                  </span>
                )}
              </button>
            </div>
            <button
              id="next-joke-btn"
              onClick={getNewJoke}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-gold-200 border border-rose-gold-400/20 font-sans-montserrat text-xs font-medium tracking-wider flex items-center gap-2 transition duration-300 cursor-pointer"
            >
              Next Laugh 😂
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
