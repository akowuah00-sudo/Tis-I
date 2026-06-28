/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Heart, Sparkles, BookOpen, GraduationCap, Cpu, Calendar, Utensils, Smile, Menu, X, Landmark } from "lucide-react";

// Import custom subcomponents
import MoodBooster from "./components/MoodBooster";
import DailyBread from "./components/DailyBread";
import AgPro from "./components/AgPro";
import InteractiveTools from "./components/InteractiveTools";
import HealthTracker from "./components/HealthTracker";
import GhanaianDiet from "./components/GhanaianDiet";
import ArcadeGames from "./components/ArcadeGames";

export default function App() {
  const [activeTab, setActiveTab] = useState<"booster" | "faith" | "agpro" | "tools" | "health" | "diet" | "arcade">("booster");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [petals, setPetals] = useState<{ id: number; left: number; delay: number; duration: number; size: number }[]>([]);

  // Spawn random delicate floating rose petals for beautiful romantic atmosphere
  useEffect(() => {
    const initialPetals = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 8 + Math.random() * 12,
      size: 12 + Math.random() * 20
    }));
    setPetals(initialPetals);
  }, []);

  // Set page tab helper
  const navigateToTab = (tab: "booster" | "faith" | "agpro" | "tools" | "health" | "diet" | "arcade") => {
    setActiveTab(tab);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative overflow-x-hidden selection:bg-rose-gold-500 selection:text-white font-sans-inter">
      
      {/* 🌸 Background Floating Rose Petals (Pointer events disabled to ensure clickability) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {petals.map((p) => (
          <div
            key={p.id}
            className="absolute animate-petal text-rose-gold-400/25 select-none"
            style={{
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              fontSize: `${p.size}px`,
              top: `-10%`
            }}
          >
            🌸
          </div>
        ))}
        {/* Abstract metallic & rose gold radial ambient lights */}
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-rose-gold-500/5 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-slate-800/15 blur-[120px]"></div>
      </div>

      {/* 👑 HEADER NAVIGATION */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-rose-gold-400/10 px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-gold-600 to-rose-gold-500 border border-rose-gold-400/20 flex items-center justify-center shadow-lg shadow-rose-gold-950/30">
              <Heart className="text-white fill-white animate-pulse" size={18} />
            </div>
            <div>
              <h1 className="font-serif-cinzel text-xl md:text-2xl text-rose-gold-200 tracking-widest font-bold">
                Tis I
              </h1>
              <p className="text-[9px] font-sans-montserrat text-slate-400 tracking-widest uppercase font-semibold">
                For Queen Eyram 👑
              </p>
            </div>
          </div>

          {/* Desktop Tab Menu */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              id="tab-btn-booster"
              onClick={() => navigateToTab("booster")}
              className={`px-4 py-2 rounded-lg text-xs font-sans-montserrat font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === "booster"
                  ? "bg-rose-gold-500/10 text-rose-gold-300 border border-rose-gold-400/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Smile size={14} />
              Booster Corner
            </button>
            <button
              id="tab-btn-faith"
              onClick={() => navigateToTab("faith")}
              className={`px-4 py-2 rounded-lg text-xs font-sans-montserrat font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === "faith"
                  ? "bg-rose-gold-500/10 text-rose-gold-300 border border-rose-gold-400/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <BookOpen size={14} />
              Daily Bread
            </button>
            <button
              id="tab-btn-agpro"
              onClick={() => navigateToTab("agpro")}
              className={`px-4 py-2 rounded-lg text-xs font-sans-montserrat font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === "agpro"
                  ? "bg-rose-gold-500/10 text-rose-gold-300 border border-rose-gold-400/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Cpu size={14} />
              Ag-Eng Pro
            </button>
            <button
              id="tab-btn-tools"
              onClick={() => navigateToTab("tools")}
              className={`px-4 py-2 rounded-lg text-xs font-sans-montserrat font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === "tools"
                  ? "bg-rose-gold-500/10 text-rose-gold-300 border border-rose-gold-400/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <GraduationCap size={14} />
              Study Tools
            </button>
            <button
              id="tab-btn-health"
              onClick={() => navigateToTab("health")}
              className={`px-4 py-2 rounded-lg text-xs font-sans-montserrat font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === "health"
                  ? "bg-rose-gold-500/10 text-rose-gold-300 border border-rose-gold-400/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Calendar size={14} />
              Period Tracker
            </button>
            <button
              id="tab-btn-diet"
              onClick={() => navigateToTab("diet")}
              className={`px-4 py-2 rounded-lg text-xs font-sans-montserrat font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === "diet"
                  ? "bg-rose-gold-500/10 text-rose-gold-300 border border-rose-gold-400/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Utensils size={14} />
              Ghanaian Diet
            </button>
            <button
              id="tab-btn-arcade"
              onClick={() => navigateToTab("arcade")}
              className={`px-4 py-2.5 rounded-lg text-xs font-sans-montserrat font-bold tracking-wider uppercase transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === "arcade"
                  ? "bg-rose-gold-500 text-white border border-rose-gold-400/40 shadow-md shadow-rose-gold-950/20"
                  : "bg-slate-900 text-rose-gold-200 hover:text-rose-gold-100 border border-rose-gold-400/10"
              }`}
            >
              🎮 The Arcade
            </button>
          </nav>

          {/* Mobile Menu Toggle Button (iOS Touch targets optimal &gt; 44px) */}
          <div className="lg:hidden">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-3 rounded-lg text-slate-300 hover:text-rose-gold-300 bg-slate-900 border border-rose-gold-400/10 transition cursor-pointer min-w-[44px] min-h-[44px]"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Sliding Menu */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 top-[73px] z-40 bg-slate-950/95 backdrop-blur-md flex flex-col p-6 space-y-3 border-t border-rose-gold-400/10 animate-fadeIn">
          <button
            id="mobile-nav-booster"
            onClick={() => navigateToTab("booster")}
            className={`w-full py-3.5 px-4 rounded-xl text-left text-sm font-sans-montserrat font-bold tracking-wider uppercase flex items-center gap-3 cursor-pointer ${
              activeTab === "booster" ? "bg-rose-gold-500 text-white" : "bg-slate-900/60 text-slate-300 border border-rose-gold-400/5"
            }`}
          >
            <Smile size={18} />
            Booster Corner & Humor 😂
          </button>
          <button
            id="mobile-nav-faith"
            onClick={() => navigateToTab("faith")}
            className={`w-full py-3.5 px-4 rounded-xl text-left text-sm font-sans-montserrat font-bold tracking-wider uppercase flex items-center gap-3 cursor-pointer ${
              activeTab === "faith" ? "bg-rose-gold-500 text-white" : "bg-slate-900/60 text-slate-300 border border-rose-gold-400/5"
            }`}
          >
            <BookOpen size={18} />
            Daily Bread & Sermon 📖
          </button>
          <button
            id="mobile-nav-agpro"
            onClick={() => navigateToTab("agpro")}
            className={`w-full py-3.5 px-4 rounded-xl text-left text-sm font-sans-montserrat font-bold tracking-wider uppercase flex items-center gap-3 cursor-pointer ${
              activeTab === "agpro" ? "bg-rose-gold-500 text-white" : "bg-slate-900/60 text-slate-300 border border-rose-gold-400/5"
            }`}
          >
            <Cpu size={18} />
            Ag-Eng Pro Careers & Startups 🌾
          </button>
          <button
            id="mobile-nav-tools"
            onClick={() => navigateToTab("tools")}
            className={`w-full py-3.5 px-4 rounded-xl text-left text-sm font-sans-montserrat font-bold tracking-wider uppercase flex items-center gap-3 cursor-pointer ${
              activeTab === "tools" ? "bg-rose-gold-500 text-white" : "bg-slate-900/60 text-slate-300 border border-rose-gold-400/5"
            }`}
          >
            <GraduationCap size={18} />
            Study Ambiance & Schedule ⏰
          </button>
          <button
            id="mobile-nav-health"
            onClick={() => navigateToTab("health")}
            className={`w-full py-3.5 px-4 rounded-xl text-left text-sm font-sans-montserrat font-bold tracking-wider uppercase flex items-center gap-3 cursor-pointer ${
              activeTab === "health" ? "bg-rose-gold-500 text-white" : "bg-slate-900/60 text-slate-300 border border-rose-gold-400/5"
            }`}
          >
            <Calendar size={18} />
            Menstrual Tracker & Hygiene 🗓️
          </button>
          <button
            id="mobile-nav-diet"
            onClick={() => navigateToTab("diet")}
            className={`w-full py-3.5 px-4 rounded-xl text-left text-sm font-sans-montserrat font-bold tracking-wider uppercase flex items-center gap-3 cursor-pointer ${
              activeTab === "diet" ? "bg-rose-gold-500 text-white" : "bg-slate-900/60 text-slate-300 border border-rose-gold-400/5"
            }`}
          >
            <Utensils size={18} />
            Ghanaian Balanced Diet Wheel 🍛
          </button>
          <button
            id="mobile-nav-arcade"
            onClick={() => navigateToTab("arcade")}
            className="w-full py-4 px-4 rounded-xl text-left text-sm font-sans-montserrat font-bold tracking-wider uppercase flex items-center gap-3 cursor-pointer bg-gradient-to-r from-rose-gold-600 to-rose-gold-500 text-white shadow-lg"
          >
            <span>🎮 The Arcade: Flappy Heart & Puzzles</span>
          </button>
        </div>
      )}

      {/* 🏡 MAIN BODY CONTAINER */}
      <main className="flex-grow z-10 max-w-7xl mx-auto w-full px-4 md:px-8 py-8 space-y-8">
        
        {/* HOMEPAGE WELCOME / PRISTINE DEEP FRIENDLY GREETING */}
        <div className="text-center space-y-3 py-6 md:py-10 border border-rose-gold-400/10 rounded-3xl bg-slate-900/40 backdrop-blur-md relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-rose-gold-500/5 rounded-full blur-3xl"></div>
          
          <span className="px-3 py-1 rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 text-xs font-sans-montserrat font-semibold tracking-wider inline-flex items-center gap-1.5">
            <Sparkles size={12} className="animate-pulse" />
            Designed Specially For You
          </span>
          
          <h2 className="font-serif-cormorant text-3xl md:text-5xl lg:text-6xl text-rose-gold-200 tracking-wide font-bold italic">
            &ldquo;Hey Eyram, wossop, you having a nice day right? 😉✨&rdquo;
          </h2>
          
          <p className="text-xs md:text-sm text-slate-400 font-sans-inter max-w-xl mx-auto tracking-normal leading-relaxed">
            Welcome to <strong className="text-rose-gold-300">Tis I</strong> — your very own highly personalized interactive laboratory, prayer vault, and laughter sanctuary. 👑💖
          </p>
        </div>

        {/* ACTIVE SECTION CONTAINER */}
        <div className="transition-all duration-300">
          {activeTab === "booster" && <MoodBooster />}
          {activeTab === "faith" && <DailyBread />}
          {activeTab === "agpro" && <AgPro />}
          {activeTab === "tools" && <InteractiveTools />}
          {activeTab === "health" && <HealthTracker />}
          {activeTab === "diet" && <GhanaianDiet />}
          {activeTab === "arcade" && <ArcadeGames />}
        </div>

      </main>

      {/* 🛡️ FOOTER */}
      <footer className="z-10 border-t border-rose-gold-400/10 bg-slate-950 py-8 px-4 md:px-8 mt-12 text-center text-slate-500 font-sans-inter text-xs space-y-2">
        <p className="font-serif-cinzel text-rose-gold-400/80 tracking-wider font-semibold">
          &ldquo;Know God, Know Peace. No God, No Peace.&rdquo;
        </p>
        <p className="text-[11px] text-slate-400">
          Created with absolute love and precision for Beautiful Queen Eyram. 🌸💍
        </p>
        <p className="text-[10px] text-slate-600 font-sans-mono">
          Tis I Companion Applet &bull; Stable Offline Engine &bull; Version 1.0.0
        </p>
      </footer>

    </div>
  );
}
