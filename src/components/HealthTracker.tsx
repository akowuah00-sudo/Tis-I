/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Calendar, HelpCircle, Activity, Heart, Droplet, Coffee, Sparkles, Smile, ShieldCheck } from "lucide-react";

export default function HealthTracker() {
  const [lastPeriodDate, setLastPeriodDate] = useState<string>("");
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [activeSymptomGuide, setActiveSymptomGuide] = useState<"cramps" | "headache" | null>("cramps");

  // Load from LocalStorage
  useEffect(() => {
    const savedDate = localStorage.getItem("tisi_period_date");
    if (savedDate) setLastPeriodDate(savedDate);
    
    const savedLength = localStorage.getItem("tisi_period_length");
    if (savedLength) setCycleLength(parseInt(savedLength, 10));

    const savedSymptoms = localStorage.getItem("tisi_symptoms_logged");
    if (savedSymptoms) setSymptoms(JSON.parse(savedSymptoms));
  }, []);

  const saveTrackerInfo = (date: string, length: number) => {
    localStorage.setItem("tisi_period_date", date);
    localStorage.setItem("tisi_period_length", length.toString());
  };

  const handleDateChange = (val: string) => {
    setLastPeriodDate(val);
    saveTrackerInfo(val, cycleLength);
  };

  const handleLengthChange = (val: number) => {
    setCycleLength(val);
    saveTrackerInfo(lastPeriodDate, val);
  };

  const toggleSymptom = (symptom: string) => {
    let updated: string[];
    if (symptoms.includes(symptom)) {
      updated = symptoms.filter((s) => s !== symptom);
    } else {
      updated = [...symptoms, symptom];
    }
    setSymptoms(updated);
    localStorage.setItem("tisi_symptoms_logged", JSON.stringify(updated));
  };

  // Calculations
  const calculateCycleDetails = () => {
    if (!lastPeriodDate) return null;
    
    const start = new Date(lastPeriodDate);
    
    // Next period date
    const nextPeriod = new Date(start);
    nextPeriod.setDate(start.getDate() + cycleLength);
    
    // Ovulation is usually cycleLength - 14
    const ovulation = new Date(start);
    ovulation.setDate(start.getDate() + (cycleLength - 14));
    
    // Fertile window: 4 days before ovulation to 1 day after
    const fertileStart = new Date(ovulation);
    fertileStart.setDate(ovulation.getDate() - 4);
    
    const fertileEnd = new Date(ovulation);
    fertileEnd.setDate(ovulation.getDate() + 1);

    const formatDate = (d: Date) => {
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    };

    return {
      nextPeriod: formatDate(nextPeriod),
      ovulation: formatDate(ovulation),
      fertileStart: formatDate(fertileStart),
      fertileEnd: formatDate(fertileEnd)
    };
  };

  const details = calculateCycleDetails();

  return (
    <div className="space-y-8" id="health-tracker-section">
      {/* Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Cycle Tracker Calendar Module */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
              <Calendar size={16} className="text-rose-gold-400" />
              Menstrual Cycle Tracker
            </span>
            <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
              Graceful Tracker 🗓️
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950/50 p-4 rounded-xl border border-rose-gold-400/5">
            <div>
              <label className="block text-[10px] font-sans-montserrat font-bold text-slate-400 uppercase mb-1">Last Period Start Date</label>
              <input
                id="period-date-input"
                type="date"
                value={lastPeriodDate}
                onChange={(e) => handleDateChange(e.target.value)}
                className="w-full text-xs font-sans-inter rounded bg-slate-900 border border-rose-gold-400/10 text-slate-200 px-3 py-2.5 focus:border-rose-gold-400/30 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-sans-montserrat font-bold text-slate-400 uppercase mb-1">Average Cycle Length (Days)</label>
              <input
                id="period-length-input"
                type="number"
                min="20"
                max="45"
                value={cycleLength}
                onChange={(e) => handleLengthChange(parseInt(e.target.value, 10))}
                className="w-full text-xs font-sans-inter rounded bg-slate-900 border border-rose-gold-400/10 text-slate-200 px-3 py-2.5 focus:border-rose-gold-400/30 focus:outline-none"
              />
            </div>
          </div>

          {/* Results Display */}
          {details ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-fadeIn">
              <div className="p-4 rounded-xl bg-gradient-to-br from-slate-950 to-slate-900 border border-rose-gold-400/10 space-y-1">
                <div className="flex items-center gap-1.5 text-rose-gold-400">
                  <Droplet size={14} className="fill-rose-gold-400 animate-pulse" />
                  <span className="text-[10px] uppercase font-sans-montserrat font-bold tracking-wider text-slate-400">Next Predicted Period</span>
                </div>
                <p className="text-lg font-sans-montserrat font-bold text-slate-100">{details.nextPeriod}</p>
                <p className="text-[10px] text-slate-400 font-sans-inter">Estimated date based on your {cycleLength}-day cycle.</p>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-br from-slate-950 to-slate-900 border border-rose-gold-400/10 space-y-1">
                <div className="flex items-center gap-1.5 text-rose-gold-400">
                  <Heart size={14} className="fill-rose-gold-400" />
                  <span className="text-[10px] uppercase font-sans-montserrat font-bold tracking-wider text-slate-400">Fertile & Ovulation Window</span>
                </div>
                <p className="text-sm font-sans-montserrat font-bold text-slate-100">{details.fertileStart} — {details.fertileEnd}</p>
                <p className="text-[10px] text-slate-400 font-sans-inter">Peak ovulation day projected for {details.ovulation}.</p>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-slate-500 italic bg-slate-950/20 rounded-xl border border-dashed border-rose-gold-400/5">
              Please choose your last period starting date above to reveal your elegant custom forecast. 😘
            </div>
          )}

          {/* Log Symptoms Section */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-sans-montserrat font-bold text-slate-400 uppercase tracking-wider">Log Today's Symptoms</h4>
            <div className="flex flex-wrap gap-1.5">
              {["Cramps", "Headache", "Fatigue", "Mood swings", "Bloating", "None / Great Vibe!"].map((symptom) => {
                const active = symptoms.includes(symptom);
                return (
                  <button
                    id={`symptom-btn-${symptom.replace(/\s+/g, "-")}`}
                    key={symptom}
                    onClick={() => toggleSymptom(symptom)}
                    className={`px-3 py-1.5 rounded-full text-xs font-sans-inter transition cursor-pointer border ${
                      active
                        ? "bg-rose-gold-500 text-white border-rose-gold-400 font-medium"
                        : "bg-slate-950 text-slate-400 border-rose-gold-400/5 hover:text-slate-200"
                    }`}
                  >
                    {symptom}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Symptom Care Oasis (Right side) */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Coffee size={15} />
                Symptom Care Oasis
              </span>
              <h3 className="font-serif-cormorant text-2xl text-slate-100 font-bold">
                Practical Relief Guides
              </h3>
            </div>

            {/* Care Selector Tabs */}
            <div className="grid grid-cols-2 gap-2">
              <button
                id="symptom-guide-cramps"
                onClick={() => setActiveSymptomGuide("cramps")}
                className={`py-2 rounded-lg text-xs font-sans-montserrat font-semibold transition cursor-pointer border ${
                  activeSymptomGuide === "cramps"
                    ? "bg-rose-gold-500 text-white border-rose-gold-400"
                    : "bg-slate-950 text-slate-400 border-rose-gold-400/5 hover:text-slate-200"
                }`}
              >
                Abdominal Pains ☕
              </button>
              <button
                id="symptom-guide-headache"
                onClick={() => setActiveSymptomGuide("headache")}
                className={`py-2 rounded-lg text-xs font-sans-montserrat font-semibold transition cursor-pointer border ${
                  activeSymptomGuide === "headache"
                    ? "bg-rose-gold-500 text-white border-rose-gold-400"
                    : "bg-slate-950 text-slate-400 border-rose-gold-400/5 hover:text-slate-200"
                }`}
              >
                Headaches 💆‍♀️
              </button>
            </div>

            {/* Display active guides */}
            <div className="p-4 rounded-xl bg-slate-950/60 border border-rose-gold-400/5 space-y-3 text-xs text-slate-300 leading-relaxed animate-fadeIn">
              {activeSymptomGuide === "cramps" ? (
                <>
                  <div className="flex items-center gap-1.5 text-rose-gold-300 font-bold font-sans-montserrat">
                    <Coffee size={13} />
                    For Abdominal Pains (Cramps)
                  </div>
                  <ul className="space-y-2 pl-3 list-disc text-slate-300">
                    <li><strong className="text-rose-gold-200">Warm Chamomile & Ginger Tea:</strong> Relaxes uterine muscles and works as a powerful natural anti-inflammatory agent.</li>
                    <li><strong className="text-rose-gold-200">Heating Pad Session:</strong> Place a warm heating pad or warm water bottle on your lower stomach for 15-minute intervals to increase local blood flow.</li>
                    <li><strong className="text-rose-gold-200">The Fetal Rest Position:</strong> Lying down on your side with your knees curled up to your chest takes the pressure off abdominal muscles!</li>
                  </ul>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-1.5 text-rose-gold-300 font-bold font-sans-montserrat">
                    <Activity size={13} />
                    For Throbbing Headaches
                  </div>
                  <ul className="space-y-2 pl-3 list-disc text-slate-300">
                    <li><strong className="text-rose-gold-200">Hydration Spark:</strong> Drink 2 full glasses of lukewarm water immediately. Mild dehydration accounts for 80% of routine headaches!</li>
                    <li><strong className="text-rose-gold-200">Peppermint Oil on Temples:</strong> Apply a tiny drop of pure peppermint oil or lavender essential oil onto your temples and massage in gentle circular patterns.</li>
                    <li><strong className="text-rose-gold-200">Dim Lights & Dark Screen:</strong> Dim your phone/laptop displays completely, close your eyes, and take 10 slow, deep diaphragmatic breaths.</li>
                  </ul>
                </>
              )}
            </div>
          </div>

          <div className="pt-2">
            <p className="text-[10px] text-slate-400 font-sans-inter text-center italic">
              Pamper yourself, Beautiful Eyram! You are worth all the comfort! 😘
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Nutrition Guide & Hair sanctuary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Period Care & Nutrition Guide */}
        <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <Droplet size={18} className="text-rose-gold-400" />
            <h3 className="font-serif-cormorant text-2xl text-slate-100 font-bold">
              Period Nutrition Guide
            </h3>
          </div>

          <p className="text-xs text-slate-400 font-sans-inter">
            Vital vitamins and minerals that our Queen Eyram must take to keep her energy skyrocketing during her cycle:
          </p>

          <div className="space-y-3">
            <div className="p-3.5 rounded-lg bg-slate-950/60 border-l-3 border-rose-gold-400 flex items-start gap-3">
              <div className="font-bold text-rose-gold-300 font-sans-mono text-sm">Fe</div>
              <div>
                <h5 className="font-sans-montserrat font-bold text-xs text-slate-200">Iron (Fe)</h5>
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans-inter">Replaces lost red blood cells, combats fatigue, and prevents anemia. Sourced in dark leafy greens, beans, egg yolks, and high-quality supplements.</p>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-950/60 border-l-3 border-rose-gold-400 flex items-start gap-3">
              <div className="font-bold text-rose-gold-300 font-sans-mono text-sm">Mg</div>
              <div>
                <h5 className="font-sans-montserrat font-bold text-xs text-slate-200">Magnesium (Mg)</h5>
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans-inter">Calms prostaglandins, relieving abdominal cramping, relaxing muscles, and optimizing sleep patterns. Sourced in dark chocolate, bananas, and pumpkin seeds.</p>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-950/60 border-l-3 border-rose-gold-400 flex items-start gap-3">
              <div className="font-bold text-rose-gold-300 font-sans-mono text-sm">B</div>
              <div>
                <h5 className="font-sans-montserrat font-bold text-xs text-slate-200">B-Complex (B6 & B12)</h5>
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans-inter">Boosts cellular energy, supports nerve signals, and helps regulate happy hormones like serotonin. Sourced in whole grains, poultry, and fortified cereals.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Female Hygiene & Hair Sanctuary */}
        <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-rose-gold-400" />
            <h3 className="font-serif-cormorant text-2xl text-slate-100 font-bold">
              Hair Sanctuary & Wig Care
            </h3>
          </div>

          <p className="text-xs text-slate-400 font-sans-inter">
            Premium luxury grooming, protective styling, and hair crown preservation rules for Queen Eyram:
          </p>

          <div className="space-y-3 text-xs text-slate-300 font-sans-inter leading-relaxed">
            <div className="p-3 rounded-lg bg-slate-950/30 border border-rose-gold-400/5">
              <strong className="text-rose-gold-300 block mb-1">👑 Wig Maintenance Blueprint:</strong>
              <ul className="list-disc pl-4 space-y-1 text-slate-400 text-[11px]">
                <li>Never brush a curly wig when completely dry (always mist with water and leave-in conditioner first to prevent split ends!).</li>
                <li>Store your lace-front wigs on mannequin stands or in clean silk bags to maintain hair sheen and avoid lace tearing.</li>
                <li>Wash with sulfate-free hydrating shampoo in cold water, scrubbing in soft downward strokes.</li>
              </ul>
            </div>

            <div className="p-3 rounded-lg bg-slate-950/30 border border-rose-gold-400/5">
              <strong className="text-rose-gold-300 block mb-1">🌱 Natural Hair & Protective Styling:</strong>
              <ul className="list-disc pl-4 space-y-1 text-slate-400 text-[11px]">
                <li>Moisturize your natural hair underneath wigs using a lightweight water-based leave-in spray, followed by shea butter or jojoba oil.</li>
                <li>Keep braids or cornrows tight but never pulling on your edges to prevent traction alopecia and keep your scalp healthy.</li>
                <li>Give your scalp 48 hours of complete rest in-between protective styling installs!</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
