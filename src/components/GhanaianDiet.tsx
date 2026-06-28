/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Droplet, Clock, Coffee, Sparkles, Plus, Trash2, Utensils, RefreshCw, AlertCircle } from "lucide-react";
import { RoutineAlarm } from "../types";

const GHANAIAN_MEALS = {
  breakfast: [
    { name: "Milo with bread and egg ☕🥚", description: "Warm chocolatey Milo paired with crusty bread and a perfectly fried/boiled egg. Super rich in proteins!" },
    { name: "Porridge (Hausa koko) with bofrot or kose 🥣🥖", description: "Spicy millet porridge paired with golden fried bofrot (puff puff) or crispy bean cakes (kose)." },
    { name: "Tea and fresh bread 🍵🍞", description: "Comforting hot tea served with freshly baked butter bread." },
    { name: "Pancakes with sweet orange drink 🥞🍊", description: "Fluffy, light pancakes accompanied by a chilled glass of fresh orange juice." }
  ],
  lunchDinner: [
    { name: "Pristine Fufu and light soup 🥣🍖", description: "Smoothly pounded cassava and plantain fufu swimming in rich goat or fish light soup." },
    { name: "Yam and garden egg stew 🥔🥬", description: "Boiled soft yam served with nutritious garden egg (eggplant) stew with salmon flakes." },
    { name: "Rice and beans (Waakye) with fish 🍛🐟", description: "Authentic waakye served with shito, talia, boiled egg, and crispy fried fish. A legendary Ghanaian plate!" },
    { name: "Rice and fried egg 🍚🍳", description: "Steaming hot fragrant rice served with a perfectly seasoned fried egg." },
    { name: "Spicy Jollof Rice 🥘🍗", description: "Rich, red, and smokey Ghanaian Jollof rice, served with tender grilled chicken and sweet fried plantains (kelewele)." },
    { name: "Savory Fried Rice 🍚🥕", description: "Wok-tossed seasoned rice packed with sweet carrots, green peas, and chicken bits." }
  ],
  snacks: [
    { name: "Chilled Yogurt and bofrot 🍦🥯", description: "Cold, creamy sweet yogurt matched with soft, sweet bofrot." },
    { name: "Fresh seasonal fruits 🍉🍍", description: "Sweet pineapple slices, fresh watermelon, and ripe mangoes to replenish vitamins!" }
  ]
};

export default function GhanaianDiet() {
  // --- WATER STATES ---
  const [waterCount, setWaterCount] = useState<number>(0);
  
  // --- ALARM STATES ---
  const [alarms, setAlarms] = useState<RoutineAlarm[]>([]);
  const [alarmTime, setAlarmTime] = useState<string>("");
  const [alarmLabel, setAlarmLabel] = useState<string>("");

  // --- DIET CHANGER STATES ---
  const [activeMealType, setActiveMealType] = useState<"breakfast" | "lunchDinner" | "snacks">("breakfast");
  const [mealIndex, setMealIndex] = useState<number>(0);

  // Load from LocalStorage
  useEffect(() => {
    const savedWater = localStorage.getItem("tisi_water_count");
    if (savedWater) setWaterCount(parseInt(savedWater, 10));

    const savedAlarms = localStorage.getItem("tisi_alarms");
    if (savedAlarms) {
      setAlarms(JSON.parse(savedAlarms));
    } else {
      const defaultAlarms: RoutineAlarm[] = [
        { id: "1", time: "08:00", label: "Drink Water & Take Iron Vitamin 💊", active: true, repeatDays: ["Daily"] },
        { id: "2", time: "16:00", label: "Check on Agricultural Drone project 🛸", active: true, repeatDays: ["Daily"] },
        { id: "3", time: "21:30", label: "Apply Hair Leave-in Conditioner & Silk Cap 👑", active: true, repeatDays: ["Daily"] }
      ];
      setAlarms(defaultAlarms);
      localStorage.setItem("tisi_alarms", JSON.stringify(defaultAlarms));
    }
  }, []);

  const saveAlarms = (updated: RoutineAlarm[]) => {
    localStorage.setItem("tisi_alarms", JSON.stringify(updated));
  };

  const handleDrinkWater = () => {
    if (waterCount >= 12) {
      alert("Wow! Beautiful Eyram, you're super hydrated! No need to overdo it, Cutie! 😘");
      return;
    }
    const updated = waterCount + 1;
    setWaterCount(updated);
    localStorage.setItem("tisi_water_count", updated.toString());
  };

  const handleResetWater = () => {
    setWaterCount(0);
    localStorage.setItem("tisi_water_count", "0");
  };

  const handleAddAlarm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alarmTime || !alarmLabel) return;
    
    const newAlarm: RoutineAlarm = {
      id: Date.now().toString(),
      time: alarmTime,
      label: alarmLabel,
      active: true,
      repeatDays: ["Daily"]
    };

    const updated = [...alarms, newAlarm];
    setAlarms(updated);
    saveAlarms(updated);
    setAlarmTime("");
    setAlarmLabel("");
  };

  const handleDeleteAlarm = (id: string) => {
    const updated = alarms.filter((a) => a.id !== id);
    setAlarms(updated);
    saveAlarms(updated);
  };

  const toggleAlarmActive = (id: string) => {
    const updated = alarms.map((a) => {
      if (a.id === id) return { ...a, active: !a.active };
      return a;
    });
    setAlarms(updated);
    saveAlarms(updated);
  };

  // Diet shuffler
  const shuffleMeal = () => {
    const list = GHANAIAN_MEALS[activeMealType];
    setMealIndex((prev) => (prev + 1) % list.length);
  };

  const handleMealTypeChange = (type: "breakfast" | "lunchDinner" | "snacks") => {
    setActiveMealType(type);
    setMealIndex(0);
  };

  const currentMeal = GHANAIAN_MEALS[activeMealType][mealIndex];

  return (
    <div className="space-y-8" id="ghanaian-diet-section">
      {/* Diet and Water Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Ghanaian Diet Suggestion Card */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Utensils size={16} className="text-rose-gold-400" />
                3-Times-a-Day Balanced Diet
              </span>
              <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
                Ghanaian Delicacies 🍲🍛
              </span>
            </div>

            <h3 className="font-serif-cormorant text-2xl text-slate-100 font-bold leading-tight">
              What should Eyram eat today?
            </h3>

            {/* Meal Type Tabs */}
            <div className="flex gap-1 bg-slate-950/60 p-1 rounded-lg border border-rose-gold-400/5">
              {(["breakfast", "lunchDinner", "snacks"] as const).map((type) => (
                <button
                  id={`meal-type-tab-${type}`}
                  key={type}
                  onClick={() => handleMealTypeChange(type)}
                  className={`flex-1 py-1.5 rounded-md text-[10px] font-sans-montserrat font-bold uppercase transition cursor-pointer ${
                    activeMealType === type
                      ? "bg-rose-gold-500 text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {type === "lunchDinner" ? "Lunch / Dinner" : type}
                </button>
              ))}
            </div>

            {/* Display Suggester Card */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-slate-950 to-slate-900 border border-rose-gold-400/10 flex items-start gap-4 animate-fadeIn">
              <div className="p-3 rounded-full bg-rose-gold-500/10 text-rose-gold-300 border border-rose-gold-400/20 text-xl font-serif-cinzel font-bold">
                🍳
              </div>
              <div className="space-y-2 flex-1">
                <h4 className="font-sans-montserrat font-bold text-sm text-rose-gold-300">
                  {currentMeal.name}
                </h4>
                <p className="text-xs text-slate-300 font-sans-inter leading-relaxed">
                  {currentMeal.description}
                </p>
                <p className="text-[10px] text-slate-400 font-sans-inter leading-relaxed italic">
                  *This suggestion supports consistent nutrition, boosting minerals like Iron and Magnesium!
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] text-slate-400 font-sans-inter">
              Eat balanced, study strong! 😘
            </span>
            <button
              id="shuffle-meal-btn"
              onClick={shuffleMeal}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-gold-200 border border-rose-gold-400/20 font-sans-montserrat text-xs font-medium tracking-wider flex items-center gap-1.5 transition duration-300 cursor-pointer"
            >
              <RefreshCw size={12} className="animate-spin-slow" />
              Suggest Another dish!
            </button>
          </div>
        </div>

        {/* Water Drinking Reminder (Right side) */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Droplet size={16} className="text-rose-gold-400" />
                Water Drink Tracker
              </span>
              <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
                Hydration Glass 🥛
              </span>
            </div>

            <h3 className="font-serif-cormorant text-2xl text-slate-100 font-bold leading-tight">
              Keep glowing, Lady!
            </h3>

            {/* Cups list */}
            <div className="grid grid-cols-4 gap-2 bg-slate-950/40 p-4 rounded-xl border border-rose-gold-400/5 justify-items-center">
              {Array.from({ length: 8 }).map((_, index) => {
                const filled = waterCount > index;
                return (
                  <div
                    key={index}
                    className={`w-10 h-14 rounded-b-xl border-2 transition-all duration-500 relative flex items-center justify-center ${
                      filled
                        ? "bg-gradient-to-t from-cyan-600 to-cyan-400/40 border-cyan-400 scale-105 shadow-md shadow-cyan-950"
                        : "bg-slate-950 border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    <span className="text-xs select-none">
                      {filled ? "💧" : "🥛"}
                    </span>
                    <span className="absolute bottom-1 text-[8px] font-sans-mono font-bold text-slate-400 select-none">
                      {index + 1}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center bg-slate-950/20 p-2.5 rounded-lg border border-rose-gold-400/5">
              <p className="text-xs text-slate-300 font-sans-inter">
                Logged Today: <strong className="text-rose-gold-300 font-bold">{waterCount} / 8 Glasses</strong>
              </p>
              {waterCount > 0 && (
                <button
                  id="reset-water-btn"
                  onClick={handleResetWater}
                  className="text-[10px] text-slate-500 hover:text-slate-400 font-sans-inter underline cursor-pointer"
                >
                  Reset Daily count
                </button>
              )}
            </div>
          </div>

          <button
            id="drink-water-btn"
            onClick={handleDrinkWater}
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-rose-gold-600 to-rose-gold-500 hover:from-rose-gold-500 hover:to-rose-gold-400 text-white font-sans-montserrat text-xs font-bold tracking-wider transition duration-300 shadow-md flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
          >
            <Plus size={14} />
            I Drank 1 Glass! 🥛✨
          </button>
        </div>
      </div>

      {/* Routine Alarms and reminders list */}
      <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
            <Clock size={16} className="text-rose-gold-400 animate-pulse" />
            Schedule Alarm Setter
          </span>
          <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
            Routines & Alarms 🔔
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Add Alarm Form */}
          <form onSubmit={handleAddAlarm} className="md:col-span-4 bg-slate-950/60 p-4 rounded-xl border border-rose-gold-400/5 space-y-4">
            <h4 className="text-xs font-sans-montserrat font-bold text-slate-400 uppercase tracking-wider">Configure New Alarm</h4>
            <div>
              <label className="block text-[10px] font-sans-montserrat font-semibold text-slate-400 uppercase mb-1">Time (24h format)</label>
              <input
                id="alarm-time-input"
                type="time"
                required
                value={alarmTime}
                onChange={(e) => setAlarmTime(e.target.value)}
                className="w-full text-xs font-sans-inter rounded bg-slate-900 border border-rose-gold-400/10 text-slate-200 px-3 py-2 focus:border-rose-gold-400/30 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-sans-montserrat font-semibold text-slate-400 uppercase mb-1">Label / Reminder Note</label>
              <input
                id="alarm-label-input"
                type="text"
                required
                placeholder="e.g. Apply skin moisture serum"
                value={alarmLabel}
                onChange={(e) => setAlarmLabel(e.target.value)}
                className="w-full text-xs font-sans-inter rounded bg-slate-900 border border-rose-gold-400/10 text-slate-200 px-3 py-2 focus:border-rose-gold-400/30 focus:outline-none"
              />
            </div>
            <button
              id="save-alarm-btn"
              type="submit"
              className="w-full py-2 rounded bg-rose-gold-500 hover:bg-rose-gold-400 text-white font-sans-montserrat text-xs font-bold transition flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
            >
              <Plus size={14} />
              Set Alarm
            </button>
          </form>

          {/* Saved Alarms Display */}
          <div className="md:col-span-8 space-y-3">
            <h4 className="text-xs font-sans-montserrat font-bold text-slate-400 uppercase tracking-wider">Active Alarms ({alarms.length})</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[220px] overflow-y-auto pr-1">
              {alarms.length === 0 ? (
                <div className="col-span-2 text-center py-12 text-slate-500 italic text-xs">
                  No active alarms configured. Build one to track vitamins and skincare!
                </div>
              ) : (
                alarms.map((alarm) => (
                  <div
                    key={alarm.id}
                    className={`p-4 rounded-xl border transition flex items-center justify-between ${
                      alarm.active
                        ? "bg-slate-950 border-rose-gold-400/20"
                        : "bg-slate-950/40 border-slate-800 opacity-60"
                    }`}
                  >
                    <div className="space-y-1.5 flex-1 pr-3">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-sans-mono font-bold text-rose-gold-400">
                          {alarm.time}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-rose-gold-400/5 font-sans-mono">
                          {alarm.repeatDays[0]}
                        </span>
                      </div>
                      <p className="text-xs text-slate-200 font-sans-inter font-medium truncate">{alarm.label}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        id={`toggle-alarm-btn-${alarm.id}`}
                        onClick={() => toggleAlarmActive(alarm.id)}
                        className={`text-[10px] px-2 py-1 rounded transition font-sans-montserrat font-bold uppercase cursor-pointer ${
                          alarm.active
                            ? "bg-rose-gold-500/20 text-rose-gold-300 border border-rose-gold-400/30"
                            : "bg-slate-900 text-slate-500 border border-slate-800"
                        }`}
                      >
                        {alarm.active ? "ON" : "OFF"}
                      </button>
                      <button
                        id={`delete-alarm-btn-${alarm.id}`}
                        onClick={() => handleDeleteAlarm(alarm.id)}
                        className="p-1.5 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-950/10 transition cursor-pointer"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
