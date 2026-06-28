/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Cpu, Plane, Globe, Bot, Landmark, GraduationCap, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AG_TECH_CAREERS, AG_BUSINESS_IDEAS, USEFUL_LINKS, AgBusinessIdea } from "../types";

export default function AgPro() {
  const [selectedIdea, setSelectedIdea] = useState<AgBusinessIdea>(AG_BUSINESS_IDEAS[0]);

  // Map icon names to lucide icons safely
  const getIcon = (name: string) => {
    switch (name) {
      case "Drone":
        return <Plane size={24} className="text-rose-gold-400" />;
      case "Cpu":
        return <Cpu size={24} className="text-rose-gold-400" />;
      case "Globe":
        return <Globe size={24} className="text-rose-gold-400" />;
      case "Bot":
        return <Bot size={24} className="text-rose-gold-400" />;
      default:
        return <Cpu size={24} className="text-rose-gold-400" />;
    }
  };

  return (
    <div className="space-y-8" id="ag-pro-section">
      {/* Intro Header */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 p-6 border border-rose-gold-400/15 shadow-xl relative overflow-hidden">
        <div className="absolute -bottom-8 -right-8 opacity-5">
          <Cpu size={180} />
        </div>
        <div className="relative z-10 space-y-3">
          <span className="px-3 py-1 rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 text-xs font-sans-montserrat font-semibold tracking-wider">
            Agricultural Engineering Major Focus 🌾🛰️
          </span>
          <h2 className="font-serif-cinzel text-xl md:text-2xl text-slate-100 tracking-wider font-bold">
            The Smart Ag-Eng Pro Sanctuary
          </h2>
          <p className="text-slate-300 text-sm font-sans-inter max-w-3xl leading-relaxed">
            Agricultural Engineering is the ultimate frontier of modern sustainability. Eyram, your major connects biology, software, and advanced machinery to feed the world with zero waste. You are paving the way for the future! Here is your career guide and startup laboratory.
          </p>
        </div>
      </div>

      {/* Grid: High Paying Careers & Business Ideas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Careers List (Left side) */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl space-y-6">
          <div className="space-y-1">
            <h3 className="font-serif-cormorant text-2xl text-slate-100 font-bold">
              High-Paying Career Pathways
            </h3>
            <p className="text-xs text-slate-400 font-sans-inter">
              Top global sectors waiting for Eyram's genius intellect!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AG_TECH_CAREERS.map((career, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-slate-950/60 border border-rose-gold-400/5 hover:border-rose-gold-400/20 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-slate-900 border border-rose-gold-400/10 group-hover:bg-rose-gold-500/10 group-hover:border-rose-gold-400/30 transition-all duration-300">
                    {getIcon(career.iconName)}
                  </div>
                  <div>
                    <h4 className="font-sans-montserrat font-bold text-xs text-slate-200 group-hover:text-rose-gold-300 transition-colors">
                      {career.title}
                    </h4>
                    <p className="text-[10px] text-rose-gold-400 font-sans-mono font-medium">
                      Est. Salary: {career.salary}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-400 font-sans-inter leading-relaxed">
                  {career.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Business Ideas Engine (Right side) */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Landmark size={15} />
                Startup Business Laboratory
              </span>
              <h3 className="font-serif-cormorant text-2xl text-slate-100 font-bold">
                Lucrative Ag-Business Ideas
              </h3>
            </div>

            {/* Selector tabs */}
            <div className="flex gap-2 border-b border-rose-gold-400/10 pb-3 overflow-x-auto">
              {AG_BUSINESS_IDEAS.map((idea, idx) => (
                <button
                  id={`idea-tab-${idx}`}
                  key={idx}
                  onClick={() => setSelectedIdea(idea)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-sans-montserrat font-medium tracking-wider uppercase transition cursor-pointer whitespace-nowrap ${
                    selectedIdea.title === idea.title
                      ? "bg-rose-gold-500 text-white"
                      : "bg-slate-950 text-slate-400 hover:text-slate-200 border border-rose-gold-400/5"
                  }`}
                >
                  {idea.title.split(" ")[1] || "Concept"}
                </button>
              ))}
            </div>

            {/* Display active idea */}
            <div className="p-4 rounded-xl bg-slate-950/50 border border-rose-gold-400/5 space-y-4 animate-fadeIn">
              <div className="flex justify-between items-start gap-4">
                <h4 className="font-sans-montserrat text-sm font-bold text-rose-gold-300">
                  {selectedIdea.title}
                </h4>
                <span className="px-2 py-0.5 rounded text-[9px] bg-emerald-500/10 text-emerald-400 font-sans-mono border border-emerald-500/20 whitespace-nowrap">
                  Investment: {selectedIdea.investment}
                </span>
              </div>
              
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-sans-montserrat font-bold text-slate-400">
                  Market Potential:
                </span>
                <p className="text-xs text-slate-300 font-sans-inter leading-relaxed">
                  {selectedIdea.potential}
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-rose-gold-400/5">
                <span className="text-[10px] uppercase font-sans-montserrat font-bold text-slate-400">
                  Step-by-Step Execution:
                </span>
                <ul className="space-y-2">
                  {selectedIdea.steps.map((step, sIdx) => (
                    <li key={sIdx} className="flex gap-2 text-xs text-slate-300 font-sans-inter leading-relaxed">
                      <span className="text-rose-gold-400 shrink-0 font-bold mt-0.5">
                        {sIdx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <p className="text-[10px] text-slate-400 font-sans-inter text-center italic">
              &ldquo;The best way to predict your future is to engineer it!&rdquo; 👑
            </p>
          </div>
        </div>
      </div>

      {/* Styled External Resource Hyperlinks */}
      <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl space-y-6">
        <div className="flex items-center gap-2">
          <GraduationCap size={20} className="text-rose-gold-400" />
          <h3 className="font-serif-cormorant text-2xl text-slate-100 font-bold">
            Useful Resources, Scholarships & Career Tools
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {USEFUL_LINKS.map((link, idx) => (
            <a
              id={`useful-link-${idx}`}
              key={idx}
              href={link.url}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-start justify-between p-4 rounded-xl bg-slate-950/40 hover:bg-slate-950/80 border border-rose-gold-400/5 hover:border-rose-gold-400/20 transition-all duration-300 group"
            >
              <div className="space-y-2 pr-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-rose-gold-400 shrink-0" />
                  <span className="font-sans-montserrat text-xs font-bold text-slate-200 group-hover:text-rose-gold-300 transition-colors">
                    {link.label}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans-inter leading-relaxed pl-5">
                  {link.description}
                </p>
              </div>
              <div className="p-1.5 rounded bg-slate-900 border border-rose-gold-400/10 text-slate-400 group-hover:text-rose-gold-300 group-hover:border-rose-gold-400/25 transition">
                <ArrowUpRight size={14} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
