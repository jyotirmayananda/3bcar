"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { vehicleData } from "@/lib/vehicleData";
import { ChevronRight, Car, Truck, Bike, Globe, Zap, Gauge, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const VehicleSelector = () => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selection, setSelection] = useState({
    type: "",
    brand: "",
    model: "",
    generation: "",
    engine: "",
  });

  const TOTAL_STEPS = 5;

  const handleSelect = (key: string, value: string) => {
    setSelection((prev) => {
      const newState = { ...prev, [key]: value };
      // Reset dependent fields if going back or changing selection
      if (key === "type") {
        newState.brand = "";
        newState.model = "";
        newState.generation = "";
        newState.engine = "";
      } else if (key === "brand") {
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
    
    // Only increment step if it's not the final engine selection
    if (key !== "engine") {
      setStep((prev) => prev + 1);
      setSearchQuery(""); // Clear search on next step
    }
  };

  const handleAnalysis = () => {
    if (!selection.engine) return;
    setLoading(true);
    setTimeout(() => {
      const params = new URLSearchParams(selection);
      router.push(`/chip-tuning-info?${params.toString()}`);
    }, 1000);
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
    setSearchQuery("");
  };

  const reset = () => {
    setStep(1);
    setSearchQuery("");
    setSelection({ type: "", brand: "", model: "", generation: "", engine: "" });
  };

  const renderStep = () => {
    switch (step) {
      case 1: // Type
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vehicleData.types.map((type) => (
              <button
                key={type.id}
                onClick={() => handleSelect("type", type.id)}
                className="flex flex-col items-center justify-center p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-racing-orange hover:bg-racing-orange/10 transition-all group"
              >
                <div className="text-gray-400 group-hover:text-racing-orange mb-4">
                  {type.id === "cars" && <Car size={48} />}
                  {type.id === "bikes" && <Bike size={48} />}
                  {type.id !== "cars" && type.id !== "bikes" && <Truck size={48} />}
                </div>
                <span className="text-lg font-black uppercase tracking-widest">{type.name}</span>
              </button>
            ))}
          </div>
        );
      case 2: // Brand
        const brands = (vehicleData.brands[selection.type] || []).filter(b => 
          b.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {brands.map((brand) => (
              <button
                key={brand.id}
                onClick={() => handleSelect("brand", brand.id)}
                className="group relative flex flex-col items-center bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-racing-orange transition-all h-28 md:h-36"
              >
                {brand.image ? (
                  <div className="w-full h-3/5 relative overflow-hidden">
                    <img 
                      src={brand.image} 
                      alt={brand.name} 
                      className="w-full h-full object-cover opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
                  </div>
                ) : (
                  <div className="w-full h-3/5 bg-white/5 flex items-center justify-center">
                    <Globe className="text-gray-600" size={24} />
                  </div>
                )}
                <div className="flex-1 flex items-center justify-center w-full px-2 text-center">
                  <span className="text-[10px] md:text-xs font-black tracking-widest uppercase text-gray-400 group-hover:text-white transition-colors">
                    {brand.name}
                  </span>
                </div>
              </button>
            ))}
          </div>
        );
      case 3: // Model
        const models = (vehicleData.models[selection.brand] || []).filter(m =>
          m.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {models.length > 0 ? models.map((model) => (
              <button
                key={model.id}
                onClick={() => handleSelect("model", model.id)}
                className="group relative flex flex-col items-center bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-racing-orange transition-all h-32 md:h-44"
              >
                {model.image ? (
                  <div className="w-full h-2/3 relative overflow-hidden">
                    <img 
                      src={model.image} 
                      alt={model.name} 
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                  </div>
                ) : (
                  <div className="w-full h-2/3 bg-white/5 flex items-center justify-center">
                    <Car className="text-gray-600" size={32} />
                  </div>
                )}
                <div className="flex-1 flex items-center justify-center w-full px-4 text-center">
                  <span className="block text-[10px] md:text-xs font-black tracking-[0.2em] uppercase text-gray-400 group-hover:text-white transition-colors">
                    {model.name}
                  </span>
                </div>
              </button>
            )) : (
              <div className="col-span-full py-20 text-center text-gray-500 font-bold uppercase tracking-widest">
                No matching models found.
                <button onClick={() => setStep(2)} className="block mx-auto mt-4 text-racing-orange hover:underline">Pick another brand</button>
              </div>
            )}
          </div>
        );
      case 4: // Generation
        const generations = vehicleData.generations[selection.model] || [
          { id: `${selection.model}-gen1`, name: "Standard (All years)" }
        ];
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generations.map((gen) => (
              <button
                key={gen.id}
                onClick={() => handleSelect("generation", gen.id)}
                className="p-6 text-left bg-white/5 border border-white/10 rounded-xl hover:border-racing-orange transition-all flex items-center justify-between group"
              >
                <div className="space-y-1">
                  <div className="text-[10px] font-black tracking-widest text-gray-500 uppercase">Engine Generation</div>
                  <div className="text-sm font-bold uppercase tracking-wider group-hover:text-racing-orange transition-colors">{gen.name}</div>
                </div>
                <ChevronRight className="text-gray-600 group-hover:text-racing-orange" />
              </button>
            ))}
          </div>
        );
      case 5: // Engine
        const engines = vehicleData.engines[selection.generation] || [];
        return (
          <div className="space-y-3">
            {engines.length > 0 ? engines.map((engine) => (
              <button
                key={engine.id}
                onClick={() => handleSelect("engine", engine.id)}
                className={cn(
                  "w-full p-5 flex items-center justify-between bg-white/5 border transition-all rounded-xl",
                  selection.engine === engine.id ? "border-racing-orange bg-racing-orange/10" : "border-white/10 hover:border-white/20"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-white/5 rounded-lg">
                    <Zap size={20} className={selection.engine === engine.id ? "text-racing-orange" : "text-gray-500"} />
                  </div>
                  <span className="font-bold text-sm tracking-wide">{engine.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  {engine.specs && (
                    <div className="text-[10px] font-black uppercase tracking-widest text-racing-orange px-2 py-1 bg-racing-orange/10 rounded">
                      Available Analysis
                    </div>
                  )}
                  <ChevronRight size={16} className="text-racing-orange" />
                </div>
              </button>
            )) : (
              <div className="py-20 text-center text-gray-500 font-bold uppercase tracking-widest">
                No engine variants listed for this generation.
                <button onClick={() => setStep(4)} className="block mx-auto mt-4 text-racing-orange hover:underline underline-offset-4">Go Back</button>
              </div>
            )}
            
            {selection.engine && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-8"
              >
                <button
                  onClick={handleAnalysis}
                  disabled={loading}
                  className={cn(
                    "w-full bg-racing-orange text-white font-black uppercase italic tracking-widest py-5 rounded-2xl transition-all relative overflow-hidden group",
                    loading && "animate-pulse"
                  )}
                >
                  <span className={cn("relative z-10 flex items-center justify-center gap-3", loading && "opacity-0")}>
                    <Gauge size={24} />
                    CHIP TUNING ANALYSIS
                  </span>
                  {loading && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                    </div>
                  )}
                </button>
              </motion.div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto glass-card p-10 mt-4 relative z-20 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl font-black tracking-tighter uppercase italic leading-none">
            CHIP TUNING <span className="text-racing-orange">CALCULATION TOOL</span>
          </h2>
          <div className="flex items-center gap-2 mt-4 text-gray-500">
            <div className="w-2 h-2 rounded-full bg-racing-orange animate-pulse" />
            <p className="text-[10px] uppercase tracking-[0.2em] font-black">
              GLOBAL VEHICLE PERFORMANCE DATABASE
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {step > 1 && (
            <button
              onClick={handleBack}
              className="text-gray-500 hover:text-white text-[10px] uppercase font-black tracking-widest transition-colors border border-white/10 px-4 py-2 rounded-lg"
            >
              ← Back
            </button>
          )}
          <button
            onClick={reset}
            className="text-racing-orange hover:text-white text-[10px] uppercase font-black tracking-widest transition-colors border border-racing-orange/20 px-4 py-2 rounded-lg"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Search Bar for Brand/Model steps */}
      {(step === 2 || step === 3) && (
        <div className="max-w-md mx-auto mb-10 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder={`Search ${step === 2 ? "Brand" : "Model"}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-racing-orange/50 transition-colors uppercase text-xs font-black tracking-widest placeholder:text-gray-600"
          />
        </div>
      )}

      {/* Progress Bar */}
      <div className="mb-10 flex items-center gap-4 text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">
        <span className="text-racing-orange">Step {step} of {TOTAL_STEPS}</span>
        <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-racing-orange shadow-[0_0_10px_rgba(255,102,0,0.5)]"
            initial={{ width: "20%" }}
            animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="min-h-[350px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Info */}
      <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap items-center justify-between gap-6 opacity-30 text-[9px] font-black uppercase tracking-[0.3em]">
        <div className="flex items-center gap-3">
          <ShieldCheck size={14} />
          ISO 9001 CERTIFIED TUNING
        </div>
        <div className="flex items-center gap-3">
          <Globe size={14} />
          GLOBAL ECU DATABASE ACCESS
        </div>
        <div className="flex items-center gap-3">
          <Clock size={14} />
          ESTIMATED TIME: ~45 MINS
        </div>
      </div>
    </div>
  );
};

// Help helper
const ShieldCheck = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const Clock = ({ size, className }: { size: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export default VehicleSelector;
