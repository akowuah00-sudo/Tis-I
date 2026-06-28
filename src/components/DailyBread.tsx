/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BookOpen, Moon, Award, ChevronRight, Compass, ShieldCheck } from "lucide-react";
import { BIBLE_VERSES, VISION_STORIES, BEDTIME_STORIES } from "../types";

const SUPER_GIRL_AFFIRMATIONS = [
  "Eyram, your intellect is razor-sharp, and your wisdom runs deep. You are a natural-born problem solver!",
  "You are incredibly gorgeous, both inside and out. Your elegance is unmatched! 💅😘",
  "God has equipped you with a peaceful heart and a brilliant mind to conquer Agricultural Engineering.",
  "You are extremely strong. Every obstacle you face is just a stepping stone to your massive success story.",
  "You deserve all the dream Porsche rides, world vacations, and beautiful romantic laughter in the world!",
  "You are a loving, kind-hearted, and incredibly cool friend who brings light and warmth to everyone. Awwn!"
];

export default function DailyBread() {
  const [verseIdx, setVerseIdx] = useState<number>(0);
  const [storyIdx, setStoryIdx] = useState<number>(0);
  const [bedtimeIdx, setBedtimeIdx] = useState<number>(0);
  const [affirmationIdx, setAffirmationIdx] = useState<number>(0);

  const cycleVerse = () => {
    setVerseIdx((prev) => (prev + 1) % BIBLE_VERSES.length);
  };

  const cycleStory = () => {
    setStoryIdx((prev) => (prev + 1) % VISION_STORIES.length);
  };

  const cycleBedtime = () => {
    setBedtimeIdx((prev) => (prev + 1) % BEDTIME_STORIES.length);
  };

  const cycleAffirmation = () => {
    setAffirmationIdx((prev) => (prev + 1) % SUPER_GIRL_AFFIRMATIONS.length);
  };

  return (
    <div className="space-y-8" id="daily-bread-section">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Bible Sermon/Verse Card */}
        <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <BookOpen size={16} className="text-rose-gold-400" />
                Scripture & Mini-Sermon
              </span>
              <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
                Daily Word 📖
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-serif-cormorant italic text-2xl text-rose-gold-100 leading-relaxed font-semibold">
                &ldquo;{BIBLE_VERSES[verseIdx].verse}&rdquo;
              </p>
              <p className="text-right text-xs font-sans-montserrat font-bold text-rose-gold-300">
                — {BIBLE_VERSES[verseIdx].reference}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/40 border-l-4 border-rose-gold-500 font-sans-inter text-slate-300 text-sm leading-relaxed space-y-1">
              <strong className="text-rose-gold-300 block text-xs tracking-wider uppercase font-sans-montserrat">
                Encouraging Mini-Sermon:
              </strong>
              <p>{BIBLE_VERSES[verseIdx].sermon}</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <p className="text-[11px] text-slate-400 font-sans-inter">
              Reflect on this word today, Queen.
            </p>
            <button
              id="next-verse-btn"
              onClick={cycleVerse}
              className="px-4 py-2 rounded-lg bg-slate-850 hover:bg-slate-700 text-rose-gold-200 border border-rose-gold-400/10 font-sans-montserrat text-xs font-medium tracking-wider flex items-center gap-1 transition cursor-pointer"
            >
              <span>Next Scripture</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* "Super Girl" Drive & Reminders */}
        <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Award size={16} className="text-rose-gold-400" />
                Super Girl Drive
              </span>
              <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter animate-pulse">
                Daily Spark ✨
              </span>
            </div>

            <h3 className="font-serif-cormorant text-2xl text-slate-100">
              Uplifting Affirmations for Beautiful Eyram
            </h3>

            <div className="relative p-6 rounded-xl bg-gradient-to-br from-slate-950 to-slate-900 border border-rose-gold-400/5 min-h-[140px] flex items-center">
              <div className="absolute top-3 left-3 text-3xl opacity-15 font-serif-cinzel text-rose-gold-400">
                &ldquo;
              </div>
              <p className="text-slate-200 text-base font-sans-inter font-medium leading-relaxed pl-4 italic">
                {SUPER_GIRL_AFFIRMATIONS[affirmationIdx]}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <p className="text-[11px] text-slate-400 font-sans-inter">
              You are intelligent, beautiful, and wise! 😘
            </p>
            <button
              id="next-affirmation-btn"
              onClick={cycleAffirmation}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-rose-gold-600 to-rose-gold-500 hover:from-rose-gold-500 hover:to-rose-gold-400 text-white font-sans-montserrat text-xs font-medium tracking-wider flex items-center gap-1 transition duration-300 shadow-md cursor-pointer"
            >
              <span>More Motivation!</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Romantic & Visionary Storytelling */}
        <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Compass size={16} className="text-rose-gold-400" />
                Visionary Future & Love
              </span>
              <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
                Future Life 🚗💨
              </span>
            </div>

            <h3 className="font-serif-cinzel text-lg text-slate-100 tracking-wider font-semibold border-b border-rose-gold-400/10 pb-2">
              {VISION_STORIES[storyIdx].title}
            </h3>

            <div className="p-4 rounded-xl bg-slate-950/40 border border-rose-gold-400/5 max-h-[220px] overflow-y-auto text-slate-300 text-sm leading-relaxed space-y-2">
              {VISION_STORIES[storyIdx].story.split("\n\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <p className="text-[11px] text-slate-400 font-sans-inter">
              Driving that dream BMW and Porsche soon! 😉
            </p>
            <button
              id="next-vision-btn"
              onClick={cycleStory}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-gold-200 border border-rose-gold-400/20 font-sans-montserrat text-xs font-medium tracking-wider flex items-center gap-1 transition duration-300 cursor-pointer"
            >
              <span>Next Vision Story</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Bedtime Stories for Princess Eyram */}
        <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Moon size={16} className="text-rose-gold-400 animate-pulse" />
                Sweet Bedtime Stories
              </span>
              <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
                Princess Sweet Dreams 💤
              </span>
            </div>

            <h3 className="font-serif-cinzel text-lg text-slate-100 tracking-wider font-semibold border-b border-rose-gold-400/10 pb-2 flex items-center gap-2">
              {BEDTIME_STORIES[bedtimeIdx].title}
            </h3>

            <div className="p-4 rounded-xl bg-slate-950/40 border border-rose-gold-400/5 max-h-[220px] overflow-y-auto text-slate-300 text-sm leading-relaxed space-y-2">
              {BEDTIME_STORIES[bedtimeIdx].story.split("\n\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <p className="text-[11px] text-slate-400 font-sans-inter">
              Rest your brilliant engineering mind... 😘
            </p>
            <button
              id="next-bedtime-btn"
              onClick={cycleBedtime}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-gold-200 border border-rose-gold-400/20 font-sans-montserrat text-xs font-medium tracking-wider flex items-center gap-1 transition duration-300 cursor-pointer"
            >
              <span>Another Sweet Dream</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
