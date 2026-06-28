/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Plus, Trash2, Edit3, Music, Play, Pause, Dumbbell, Award, Flame, Check, Sparkles, Volume2 } from "lucide-react";
import { ScheduleItem, DigitalNote } from "../types";

export default function InteractiveTools() {
  // --- SCHEDULE STATES ---
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [newTime, setNewTime] = useState<string>("");
  const [newTask, setNewTask] = useState<string>("");
  const [newCategory, setNewCategory] = useState<"study" | "workout" | "routine" | "personal">("study");

  // --- NOTES STATES ---
  const [notes, setNotes] = useState<DigitalNote[]>([]);
  const [noteTitle, setNoteTitle] = useState<string>("");
  const [noteContent, setNoteContent] = useState<string>("");
  const [noteCategory, setNoteCategory] = useState<"general" | "formula" | "reflection">("general");

  // --- WORKOUT STATES ---
  const [workoutStreak, setWorkoutStreak] = useState<number>(0);
  const [lastWorkoutDate, setLastWorkoutDate] = useState<string>("");

  // --- AUDIO STATES ---
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedTrack, setSelectedTrack] = useState<"rain-synth" | "lofi" | "piano">("rain-synth");
  const [volume, setVolume] = useState<number>(0.4);

  // Audio refs & context
  const audioContextRef = useRef<AudioContext | null>(null);
  const noiseSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const streamAudioRef = useRef<HTMLAudioElement | null>(null);

  // Load from LocalStorage
  useEffect(() => {
    const savedSchedule = localStorage.getItem("tisi_schedule");
    if (savedSchedule) {
      setSchedule(JSON.parse(savedSchedule));
    } else {
      // Default placeholder items to get started
      const defaults: ScheduleItem[] = [
        { id: "1", time: "08:30 AM", task: "Review Agricultural Engineering Hydrology Lecture", category: "study" },
        { id: "2", time: "04:30 PM", task: "Quick high-intensity home workout (30 mins)", category: "workout" },
        { id: "3", time: "09:00 PM", task: "Prepare warm herbal chamomile tea", category: "routine" }
      ];
      setSchedule(defaults);
      localStorage.setItem("tisi_schedule", JSON.stringify(defaults));
    }

    const savedNotes = localStorage.getItem("tisi_notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    } else {
      const defaults: DigitalNote[] = [
        { id: "1", title: "Smart Irrigation Formula", content: "Q = C * I * A\nWhere Q = peak runoff rate, C = runoff coefficient, I = rainfall intensity, A = catchment area.\nExtremely vital for my finals!", date: "2026-06-28", category: "formula" },
        { id: "2", title: "Sunday Gratitude Reflection", content: "God is so faithful. Reflecting on: 'Know God, Know Peace'. I am going to make it big, drive my Porsche, and live with total joy.", date: "2026-06-28", category: "reflection" }
      ];
      setNotes(defaults);
      localStorage.setItem("tisi_notes", JSON.stringify(defaults));
    }

    const savedStreak = localStorage.getItem("tisi_workout_streak");
    if (savedStreak) setWorkoutStreak(parseInt(savedStreak, 10));

    const savedWorkoutDate = localStorage.getItem("tisi_last_workout_date");
    if (savedWorkoutDate) setLastWorkoutDate(savedWorkoutDate);
  }, []);

  // Sync state functions
  const saveScheduleToLocalStorage = (items: ScheduleItem[]) => {
    localStorage.setItem("tisi_schedule", JSON.stringify(items));
  };

  const saveNotesToLocalStorage = (items: DigitalNote[]) => {
    localStorage.setItem("tisi_notes", JSON.stringify(items));
  };

  // --- ACTIONS ---
  const handleAddSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTime || !newTask) return;
    const newItem: ScheduleItem = {
      id: Date.now().toString(),
      time: newTime,
      task: newTask,
      category: newCategory
    };
    const updated = [...schedule, newItem];
    setSchedule(updated);
    saveScheduleToLocalStorage(updated);
    setNewTime("");
    setNewTask("");
  };

  const handleDeleteSchedule = (id: string) => {
    const updated = schedule.filter((item) => item.id !== id);
    setSchedule(updated);
    saveScheduleToLocalStorage(updated);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle || !noteContent) return;
    const newNote: DigitalNote = {
      id: Date.now().toString(),
      title: noteTitle,
      content: noteContent,
      date: new Date().toISOString().split("T")[0],
      category: noteCategory
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    saveNotesToLocalStorage(updated);
    setNoteTitle("");
    setNoteContent("");
  };

  const handleDeleteNote = (id: string) => {
    const updated = notes.filter((item) => item.id !== id);
    setNotes(updated);
    saveNotesToLocalStorage(updated);
  };

  const handleWorkoutIncrement = () => {
    const today = new Date().toISOString().split("T")[0];
    if (lastWorkoutDate === today) {
      alert("Oops! Beautiful Eyram, you've already logged your workout for today! Rest up, Cutie! 😘");
      return;
    }
    const newStreak = workoutStreak + 1;
    setWorkoutStreak(newStreak);
    setLastWorkoutDate(today);
    localStorage.setItem("tisi_workout_streak", newStreak.toString());
    localStorage.setItem("tisi_last_workout_date", today);
  };

  const handleResetStreak = () => {
    if (window.confirm("Are you sure you want to restart your workout count, Queen?")) {
      setWorkoutStreak(0);
      setLastWorkoutDate("");
      localStorage.removeItem("tisi_workout_streak");
      localStorage.removeItem("tisi_last_workout_date");
    }
  };

  // --- AUDIO SYNTHESIZER / STREAM CONTROLLER ---
  // Generate Pink Rain noise completely offline using Web Audio API
  const startRainSynth = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioContextRef.current = ctx;

      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      // Pink noise algorithm
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        b6 = white * 0.115926;
        output[i] = pink * 0.09; // scale to gentle volume
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Soft rain filter (lowpass)
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(850, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(volume, ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start();

      noiseSourceRef.current = whiteNoise;
      gainNodeRef.current = gain;
    } catch (e) {
      console.error("Failed to start audio context", e);
    }
  };

  const stopRainSynth = () => {
    if (noiseSourceRef.current) {
      try {
        noiseSourceRef.current.stop();
      } catch (e) {}
      noiseSourceRef.current = null;
    }
    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (e) {}
      audioContextRef.current = null;
    }
  };

  // Toggle Play/Pause
  const togglePlayAmbiance = () => {
    if (isPlaying) {
      // Pause
      setIsPlaying(false);
      if (selectedTrack === "rain-synth") {
        stopRainSynth();
      } else {
        if (streamAudioRef.current) {
          streamAudioRef.current.pause();
        }
      }
    } else {
      // Play
      setIsPlaying(true);
      if (selectedTrack === "rain-synth") {
        startRainSynth();
      } else {
        if (streamAudioRef.current) {
          streamAudioRef.current.volume = volume;
          streamAudioRef.current.play().catch((err) => {
            console.error("Audio stream playback failed", err);
            setIsPlaying(false);
          });
        }
      }
    }
  };

  // Switch Track
  const handleTrackChange = (track: "rain-synth" | "lofi" | "piano") => {
    // If playing, stop current
    if (isPlaying) {
      if (selectedTrack === "rain-synth") {
        stopRainSynth();
      } else if (streamAudioRef.current) {
        streamAudioRef.current.pause();
      }
    }

    setSelectedTrack(track);

    // If it was playing, play the new one
    if (isPlaying) {
      setTimeout(() => {
        if (track === "rain-synth") {
          startRainSynth();
        } else if (streamAudioRef.current) {
          streamAudioRef.current.src = track === "lofi" 
            ? "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
            : "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3";
          streamAudioRef.current.volume = volume;
          streamAudioRef.current.play().catch(() => setIsPlaying(false));
        }
      }, 100);
    }
  };

  // Update volume
  const handleVolumeChange = (newVal: number) => {
    setVolume(newVal);
    if (gainNodeRef.current && selectedTrack === "rain-synth") {
      gainNodeRef.current.gain.setValueAtTime(newVal, audioContextRef.current ? audioContextRef.current.currentTime : 0);
    }
    if (streamAudioRef.current) {
      streamAudioRef.current.volume = newVal;
    }
  };

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      stopRainSynth();
    };
  }, []);

  return (
    <div className="space-y-8" id="interactive-tools-section">
      {/* Grid for Schedule and Ambiance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dynamic Schedule Builder */}
        <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Edit3 size={16} className="text-rose-gold-400" />
                Dynamic Schedule Builder
              </span>
              <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
                My Day ⏰
              </span>
            </div>

            {/* Input Form */}
            <form onSubmit={handleAddSchedule} className="bg-slate-950/60 p-4 rounded-xl border border-rose-gold-400/5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-sans-montserrat font-semibold text-slate-400 uppercase mb-1">Time (e.g. 10:00 AM)</label>
                  <input
                    id="sched-time-input"
                    type="text"
                    required
                    placeholder="e.g. 10:00 AM"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full text-xs font-sans-inter rounded bg-slate-900 border border-rose-gold-400/10 text-slate-200 px-3 py-2 focus:border-rose-gold-400/30 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-sans-montserrat font-semibold text-slate-400 uppercase mb-1">Category</label>
                  <select
                    id="sched-cat-select"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full text-xs font-sans-inter rounded bg-slate-900 border border-rose-gold-400/10 text-slate-200 px-3 py-2 focus:border-rose-gold-400/30 focus:outline-none"
                  >
                    <option value="study">📚 Study Focus</option>
                    <option value="workout">🏋️‍♀️ Workout Block</option>
                    <option value="routine">💡 Routine/Alarm</option>
                    <option value="personal">💖 Personal Care</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-sans-montserrat font-semibold text-slate-400 uppercase mb-1">Task Details</label>
                <div className="flex gap-2">
                  <input
                    id="sched-task-input"
                    type="text"
                    required
                    placeholder="e.g. Hydroponics project research"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    className="flex-1 text-xs font-sans-inter rounded bg-slate-900 border border-rose-gold-400/10 text-slate-200 px-3 py-2 focus:border-rose-gold-400/30 focus:outline-none"
                  />
                  <button
                    id="sched-add-btn"
                    type="submit"
                    className="px-4 py-2 rounded bg-rose-gold-500 hover:bg-rose-gold-400 text-white font-sans-montserrat text-xs font-bold transition flex items-center gap-1 active:scale-95 cursor-pointer"
                  >
                    <Plus size={14} />
                    Add
                  </button>
                </div>
              </div>
            </form>

            {/* List of items */}
            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
              {schedule.length === 0 ? (
                <p className="text-xs text-slate-500 italic text-center py-4">No routines scheduled yet. Add one above! 😘</p>
              ) : (
                schedule.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-950/30 border border-rose-gold-400/5 hover:border-rose-gold-400/10 transition"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-sans-mono font-bold text-rose-gold-400 shrink-0">
                        {item.time}
                      </span>
                      <div className="space-y-0.5">
                        <p className="text-xs font-sans-inter text-slate-200">{item.task}</p>
                        <span className="inline-block text-[9px] font-sans-montserrat px-1.5 py-0.5 rounded bg-slate-900 border border-rose-gold-400/5 text-slate-400">
                          {item.category === "study" && "📚 Study"}
                          {item.category === "workout" && "🏋️‍♀️ Workout"}
                          {item.category === "routine" && "💡 Routine"}
                          {item.category === "personal" && "💖 Personal"}
                        </span>
                      </div>
                    </div>
                    <button
                      id={`delete-sched-btn-${item.id}`}
                      onClick={() => handleDeleteSchedule(item.id)}
                      className="p-1.5 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-950/10 transition cursor-pointer"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Study Ambiance & Fitness Reminders */}
        <div className="space-y-6">
          {/* Study Ambiance Audio Player */}
          <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Music size={16} className="text-rose-gold-400" />
                Study Ambiance Player
              </span>
              {isPlaying && (
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-3 bg-rose-gold-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-1.5 h-4 bg-rose-gold-400 rounded-full animate-bounce delay-200"></span>
                  <span className="w-1.5 h-2 bg-rose-gold-400 rounded-full animate-bounce delay-300"></span>
                </div>
              )}
            </div>

            <h3 className="font-serif-cormorant text-xl text-slate-100 font-bold leading-tight">
              Focus Sound Therapy for the Princess
            </h3>

            {/* Audio streams */}
            <div className="grid grid-cols-3 gap-2">
              <button
                id="track-synth-btn"
                onClick={() => handleTrackChange("rain-synth")}
                className={`p-2.5 rounded-lg text-xs font-sans-montserrat transition cursor-pointer border flex flex-col items-center gap-1.5 ${
                  selectedTrack === "rain-synth"
                    ? "bg-rose-gold-500 text-white border-rose-gold-400"
                    : "bg-slate-950 text-slate-400 border-rose-gold-400/5 hover:text-slate-200"
                }`}
              >
                <Sparkles size={14} />
                <span className="text-[10px] text-center font-semibold">Rain Synth (Offline)</span>
              </button>
              <button
                id="track-lofi-btn"
                onClick={() => handleTrackChange("lofi")}
                className={`p-2.5 rounded-lg text-xs font-sans-montserrat transition cursor-pointer border flex flex-col items-center gap-1.5 ${
                  selectedTrack === "lofi"
                    ? "bg-rose-gold-500 text-white border-rose-gold-400"
                    : "bg-slate-950 text-slate-400 border-rose-gold-400/5 hover:text-slate-200"
                }`}
              >
                <Music size={14} />
                <span className="text-[10px] text-center font-semibold">Chill Lofi Beats</span>
              </button>
              <button
                id="track-piano-btn"
                onClick={() => handleTrackChange("piano")}
                className={`p-2.5 rounded-lg text-xs font-sans-montserrat transition cursor-pointer border flex flex-col items-center gap-1.5 ${
                  selectedTrack === "piano"
                    ? "bg-rose-gold-500 text-white border-rose-gold-400"
                    : "bg-slate-950 text-slate-400 border-rose-gold-400/5 hover:text-slate-200"
                }`}
              >
                <Music size={14} />
                <span className="text-[10px] text-center font-semibold">Soft Piano Loop</span>
              </button>
            </div>

            {/* Controls */}
            <div className="p-4 rounded-xl bg-slate-950/60 border border-rose-gold-400/5 flex items-center justify-between gap-4">
              <button
                id="play-pause-ambiance-btn"
                onClick={togglePlayAmbiance}
                className={`p-3 rounded-full text-white transition active:scale-95 cursor-pointer shadow-md ${
                  isPlaying 
                    ? "bg-rose-gold-600 hover:bg-rose-gold-700" 
                    : "bg-gradient-to-r from-rose-gold-600 to-rose-gold-500 hover:from-rose-gold-500 hover:to-rose-gold-400"
                }`}
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} className="translate-x-0.5" />}
              </button>

              <div className="flex-1 space-y-1">
                <p className="text-[10px] uppercase font-sans-montserrat tracking-wider font-bold text-slate-400">
                  {selectedTrack === "rain-synth" && "🌧️ Synthesizing Organic Soft Rain (100% Offline)"}
                  {selectedTrack === "lofi" && "🎵 Streaming Chill Lofi Beats (Relaxing)"}
                  {selectedTrack === "piano" && "🎹 Streaming Classic Soft Study Piano"}
                </p>
                <div className="flex items-center gap-2">
                  <Volume2 size={12} className="text-slate-400" />
                  <input
                    id="volume-slider"
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={volume}
                    onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                    className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-gold-500"
                  />
                </div>
              </div>
            </div>

            {/* Hidden HTML5 Audio Element for streaming audio */}
            <audio
              ref={streamAudioRef}
              loop
              className="hidden"
              src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
            />
          </div>

          {/* Workout & Fitness Motivation Prompts */}
          <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
                <Dumbbell size={16} className="text-rose-gold-400 animate-pulse" />
                Workout & Fitness Drive
              </span>
              <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
                Fit Queen 🏋️‍♀️
              </span>
            </div>

            <div className="flex items-center gap-4 bg-slate-950/40 p-4 rounded-xl border border-rose-gold-400/5">
              <div className="p-3 rounded-full bg-rose-gold-500/10 border border-rose-gold-400/20 text-rose-gold-400">
                <Flame size={24} className="animate-bounce" />
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-300 font-sans-inter leading-relaxed">
                  Gentle reminder, Eyram: sweating is beauty! Stay active, crush your workout block, and release those amazing happy hormones! 😘
                </p>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-sans-montserrat font-bold text-rose-gold-300">
                    Current Streak: {workoutStreak} Days 🔥
                  </span>
                  {workoutStreak > 0 && (
                    <button
                      id="reset-streak-btn"
                      onClick={handleResetStreak}
                      className="text-[10px] text-slate-500 hover:text-slate-400 underline"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

            <button
              id="log-workout-btn"
              onClick={handleWorkoutIncrement}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-rose-gold-600 to-rose-gold-500 hover:from-rose-gold-500 hover:to-rose-gold-400 text-white font-sans-montserrat text-xs font-bold tracking-wider transition duration-300 shadow-md flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            >
              <Check size={14} />
              I Crushed My Workout Today! 🏋️‍♀️
            </button>
          </div>
        </div>
      </div>

      {/* Minimalist Note Space (Full Width below) */}
      <div className="rounded-2xl bg-slate-900/60 backdrop-blur-md p-6 border border-rose-gold-400/10 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-rose-gold-300 font-sans-montserrat text-xs tracking-wider uppercase font-semibold">
            <Edit3 size={16} className="text-rose-gold-400" />
            Minimalist private notepad
          </span>
          <span className="px-2.5 py-1 text-[10px] rounded-full bg-rose-gold-400/10 text-rose-gold-300 border border-rose-gold-400/20 font-sans-inter">
            Random Thoughts & Formulas ✏️
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Note Form */}
          <form onSubmit={handleAddNote} className="md:col-span-5 space-y-3 bg-slate-950/60 p-4 rounded-xl border border-rose-gold-400/5">
            <div>
              <label className="block text-[10px] font-sans-montserrat font-semibold text-slate-400 uppercase mb-1">Note Title</label>
              <input
                id="note-title-input"
                type="text"
                required
                placeholder="e.g. Soil Mechanics formula"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                className="w-full text-xs font-sans-inter rounded bg-slate-900 border border-rose-gold-400/10 text-slate-200 px-3 py-2 focus:border-rose-gold-400/30 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-sans-montserrat font-semibold text-slate-400 uppercase mb-1">Category</label>
              <div className="grid grid-cols-3 gap-1">
                {(["general", "formula", "reflection"] as const).map((cat) => (
                  <button
                    id={`note-cat-${cat}`}
                    key={cat}
                    type="button"
                    onClick={() => setNoteCategory(cat)}
                    className={`py-1 rounded text-[10px] font-sans-montserrat capitalize transition cursor-pointer ${
                      noteCategory === cat
                        ? "bg-rose-gold-500 text-white font-bold"
                        : "bg-slate-900 text-slate-400 border border-rose-gold-400/5"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-sans-montserrat font-semibold text-slate-400 uppercase mb-1">Content</label>
              <textarea
                id="note-content-textarea"
                required
                rows={4}
                placeholder="Write down random formulas, insights, or cozy reflections here..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                className="w-full text-xs font-sans-inter rounded bg-slate-900 border border-rose-gold-400/10 text-slate-200 px-3 py-2 focus:border-rose-gold-400/30 focus:outline-none resize-none"
              />
            </div>
            <button
              id="save-note-btn"
              type="submit"
              className="w-full py-2 rounded bg-gradient-to-r from-rose-gold-600 to-rose-gold-500 hover:from-rose-gold-500 hover:to-rose-gold-400 text-white font-sans-montserrat text-xs font-bold transition duration-300 cursor-pointer"
            >
              Save Note 💖
            </button>
          </form>

          {/* Saved Notes Display */}
          <div className="md:col-span-7 space-y-3">
            <h4 className="font-sans-montserrat text-xs font-bold text-slate-400 uppercase tracking-wider">Saved Reflections ({notes.length})</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[310px] overflow-y-auto pr-1">
              {notes.length === 0 ? (
                <div className="col-span-2 text-center py-12 text-slate-500 italic text-xs">
                  Your notepad is currently clean. Scribble your random ideas, formula sheets, or prayers above!
                </div>
              ) : (
                notes.map((note) => (
                  <div
                    key={note.id}
                    className="p-4 rounded-xl bg-slate-950/60 border border-rose-gold-400/5 hover:border-rose-gold-400/15 transition flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-start gap-2">
                        <h5 className="font-sans-montserrat font-bold text-xs text-slate-200 break-words">{note.title}</h5>
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-sans-mono font-bold capitalize shrink-0 ${
                          note.category === "formula" ? "bg-amber-500/10 text-amber-400 border border-amber-500/10" :
                          note.category === "reflection" ? "bg-rose-gold-500/15 text-rose-gold-300 border border-rose-gold-500/10" :
                          "bg-slate-900 text-slate-400 border border-rose-gold-400/5"
                        }`}>
                          {note.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 font-sans-inter leading-relaxed whitespace-pre-wrap break-words">{note.content}</p>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-rose-gold-400/5">
                      <span className="text-[9px] font-sans-mono text-slate-500">{note.date}</span>
                      <button
                        id={`delete-note-btn-${note.id}`}
                        onClick={() => handleDeleteNote(note.id)}
                        className="text-[10px] text-slate-500 hover:text-rose-400 transition cursor-pointer"
                      >
                        Delete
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
