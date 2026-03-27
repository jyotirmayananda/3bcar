"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { vehicleData } from "@/lib/vehicleData";
import { Gauge, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const PerformanceCalculator = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [selection, setSelection] = useState({
    type: "cars",
    brand: "",
    model: "",
    generation: "",
    engine: "",
  });

  const [activeType, setActiveType] = useState<"cars" | "bikes">("cars");

  const handleSelect = (key: string, value: string) => {
    setSelection((prev) => {
      const newState = { ...prev, [key]: value };
      // Reset dependent fields
      if (key === "brand") {
        newState.model = "";
        newState.generation = "";
        newState.engine = "";
      } else if (key === "model") {
        newState.generation = "";
        newState.engine = "";
      } else if (key === "generation") {
        newState.engine = "";
      }
      return newState;
    });
  };

  const handleAnalysis = () => {
    if (!selection.brand || !selection.model || !selection.generation || !selection.engine) return;
    
    setLoading(true);
    // Simulate thinking/analyzing
    setTimeout(() => {
      const params = new URLSearchParams(selection);
      router.push(`/chip-tuning-info?${params.toString()}`);
    }, 1500);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-0">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neon-red/10 rounded-lg">
            <Gauge className="text-neon-red" size={24} />
          </div>
          <h2 className="font-orbitron font-black text-lg md:text-xl tracking-wider uppercase italic">
            CHIP TUNING <span className="text-white/60">CALCULATION TOOL</span>
          </h2>
        </div>
        
        <div className="flex items-center gap-8">
          {/* Car/Bike Toggle */}
          <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
            {["cars", "bikes"].map((t) => (
              <button
                key={t}
                onClick={() => {
                  setActiveType(t as "cars" | "bikes");
                  setSelection({ type: t, brand: "", model: "", generation: "", engine: "" });
                }}
                className={cn(
                  "px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-md transition-all",
                  activeType === t ? "bg-neon-red text-white shadow-lg" : "text-gray-500 hover:text-white"
                )}
              >
                {t}
              </button>
            ))}
          </div>
          
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] hidden md:block">
            AVAILABLE <span className="text-neon-red">10,915</span> VEHICLES
          </div>
        </div>
      </div>

      {/* Calculator Main Bar */}
      <div className="bg-deep-black/80 backdrop-blur-md border border-white/10 p-4 md:p-6 rounded-2xl shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-red/5 via-transparent to-neon-blue/5 opacity-30" />
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
          {/* Brand */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black tracking-widest text-gray-500 ml-1">Brand</label>
            <div className="relative">
              <select
                value={selection.brand}
                onChange={(e) => handleSelect("brand", e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-neon-red appearance-none transition-all cursor-pointer hover:bg-white/10"
              >
                <option value="" disabled className="bg-deep-black">Select Brand</option>
                {vehicleData.brands[activeType]?.map((b) => (
                  <option key={b.id} value={b.id} className="bg-deep-black">
                    {b.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Model */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black tracking-widest text-gray-500 ml-1">Model</label>
            <div className="relative">
              <select
                disabled={!selection.brand}
                value={selection.model}
                onChange={(e) => handleSelect("model", e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-neon-red appearance-none transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10"
              >
                <option value="" disabled className="bg-deep-black">Select Model</option>
                {vehicleData.models[selection.brand]?.map((m) => (
                  <option key={m.id} value={m.id} className="bg-deep-black">
                    {m.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Generation */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black tracking-widest text-gray-500 ml-1">Generation</label>
            <div className="relative">
              <select
                disabled={!selection.model}
                value={selection.generation}
                onChange={(e) => handleSelect("generation", e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-neon-red appearance-none transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10"
              >
                <option value="" disabled className="bg-deep-black">Select Generation</option>
                {vehicleData.generations[selection.model]?.map((g) => (
                  <option key={g.id} value={g.id} className="bg-deep-black">
                    {g.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Engine */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-black tracking-widest text-gray-500 ml-1">Engine</label>
            <div className="relative">
              <select
                disabled={!selection.generation}
                value={selection.engine}
                onChange={(e) => handleSelect("engine", e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-neon-red appearance-none transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10"
              >
                <option value="" disabled className="bg-deep-black">Select Engine</option>
                {vehicleData.engines[selection.generation]?.map((e) => (
                  <option key={e.id} value={e.id} className="bg-deep-black">
                    {e.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
            </div>
          </div>

          {/* Analysis Button */}
          <div className="flex items-end pb-[1px]">
            <button
              disabled={!selection.engine || loading}
              onClick={handleAnalysis}
              className={cn(
                "w-full bg-neon-red text-white font-orbitron font-black uppercase italic tracking-widest py-3 rounded-lg transition-all duration-300 relative overflow-hidden group",
                !selection.engine && "opacity-50 cursor-not-allowed grayscale",
                loading && "animate-pulse"
              )}
            >
              <span className={cn("relative z-10", loading && "opacity-0")}>Analysis</span>
              {loading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                </div>
              )}
              {/* Shine effect */}
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceCalculator;
