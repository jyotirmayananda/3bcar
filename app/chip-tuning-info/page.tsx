"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { vehicleData } from "@/lib/vehicleData";
import { motion } from "framer-motion";
import { Gauge, Zap, TrendingUp, ArrowLeft, ShieldCheck, Clock, ChevronRight } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";
import { cn } from "@/lib/utils";

const ResultsContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const brandId = searchParams.get("brand");
  const modelId = searchParams.get("model");
  const genId = searchParams.get("generation");
  const engineId = searchParams.get("engine");

  const brand = vehicleData.brands.cars?.find(b => b.id === brandId) || 
                vehicleData.brands.bikes?.find(b => b.id === brandId);
  const model = vehicleData.models[brandId || ""]?.find(m => m.id === modelId);
  const generation = vehicleData.generations[modelId || ""]?.find(g => g.id === genId);
  const engine = vehicleData.engines[genId || ""]?.find(e => e.id === engineId);

  if (!engine || !engine.specs) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
        <h2 className="text-2xl font-bold mb-4">No Data Found</h2>
        <p className="text-gray-400 mb-8">We couldn&apos;t find performance data for this specific configuration.</p>
        <GlowButton href="/" variant="red">Back to Calculator</GlowButton>
      </div>
    );
  }

  const { hp, torque } = engine.specs;
  const hpDiff = hp.tuned - hp.original;
  const torqueDiff = torque.tuned - torque.original;

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <div className="container mx-auto px-6">
        {/* Breadcrumbs / Back */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-12 uppercase text-xs font-black tracking-widest"
        >
          <ArrowLeft size={16} />
          Back to Selection
        </button>

        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-red/10 border border-neon-red/20 mb-6">
            <Zap className="text-neon-red" size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest text-neon-red uppercase tracking-[0.2em]">Calibration Report ID: 3B-{brandId?.toUpperCase()}-{engineId?.toUpperCase()}</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black tracking-tighter uppercase italic leading-none mb-4">
            {brand?.name} <span className="neon-text-gradient">{model?.name}</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl font-medium">
            {generation?.name} — {engine.name}
          </p>
        </div>

        {/* Technical Specs Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "ECU MODEL", value: engine.ecuModel || "Bosch MD1/MG1 Series" },
            { label: "TUNING METHOD", value: engine.tuningMethod || "OBD / BENCH" },
            { label: "CYLINDERS", value: "Multi-Core" },
            { label: "STAGE", value: "STAGE 1" },
          ].map((spec, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl text-center">
              <div className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">{spec.label}</div>
              <div className="text-xs font-bold text-white uppercase">{spec.value}</div>
            </div>
          ))}
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* HP Card */}
          <div className="glass-card p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Gauge size={120} />
            </div>
            
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-500 mb-8">Horsepower (HP)</h3>
            
            <div className="space-y-12 relative z-10">
              {/* Bars */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-1">
                    <span className="text-gray-400">Original</span>
                    <span>{hp.original} HP</span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(hp.original / hp.tuned) * 100}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-gray-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-1">
                    <span className="text-neon-red">3B Performance</span>
                    <span className="text-neon-red">{hp.tuned} HP</span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden shadow-[0_0_20px_rgba(255,45,32,0.2)]">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-neon-red to-neon-orange"
                    />
                  </div>
                </div>
              </div>

              {/* Difference Badge */}
              <div className="flex items-center gap-4 py-4 px-6 bg-neon-red/10 rounded-xl border border-neon-red/20 inline-flex">
                <TrendingUp className="text-neon-red" size={24} />
                <div>
                  <div className="text-2xl font-black text-neon-red">+{hpDiff} HP</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Power Gain</div>
                </div>
              </div>
            </div>
          </div>

          {/* Torque Card */}
          <div className="glass-card p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Zap size={120} />
            </div>
            
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-500 mb-8">Torque (NM)</h3>
            
            <div className="space-y-12 relative z-10">
              {/* Bars */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-1">
                    <span className="text-gray-400">Original</span>
                    <span>{torque.original} NM</span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(torque.original / torque.tuned) * 100}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-gray-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-1">
                    <span className="text-neon-blue">3B Performance</span>
                    <span className="text-neon-blue">{torque.tuned} NM</span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden shadow-[0_0_20px_rgba(0,112,243,0.2)]">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
                      className="h-full bg-gradient-to-r from-neon-blue to-cyan-400"
                    />
                  </div>
                </div>
              </div>

              {/* Difference Badge */}
              <div className="flex items-center gap-4 py-4 px-6 bg-neon-blue/10 rounded-xl border border-neon-blue/20 inline-flex">
                <TrendingUp className="text-neon-blue" size={24} />
                <div>
                  <div className="text-2xl font-black text-neon-blue">+{torqueDiff} NM</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Torque Gain</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 0-100 and Efficiency if available */}
        {(engine.zeroToHundred) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="glass-card p-8 bg-gradient-to-br from-racing-orange/5 to-transparent">
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-500 mb-8">Acceleration (0-100 KM/H)</h3>
              <div className="flex items-end gap-12">
                <div>
                  <div className="text-xs font-bold text-gray-500 uppercase mb-2">Original</div>
                  <div className="text-4xl font-black italic">{engine.zeroToHundred.original}</div>
                </div>
                <div className="pb-1 text-neon-red">
                  <ChevronRight size={32} />
                </div>
                <div>
                  <div className="text-xs font-bold text-neon-red uppercase mb-2">Tuned</div>
                  <div className="text-5xl font-black italic text-neon-red">{engine.zeroToHundred.tuned}</div>
                </div>
              </div>
              <div className="mt-6 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                Estimated improvement based on stage 1 calibration
              </div>
            </div>
            
            <div className="glass-card p-8 bg-gradient-to-br from-green-500/5 to-transparent border-green-500/10">
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-500 mb-8">Fuel Efficiency (ECO Mode)</h3>
              <div className="flex items-center gap-6">
                <div className="p-4 bg-green-500/10 rounded-2xl text-green-500">
                  <TrendingUp size={40} />
                </div>
                <div>
                  <div className="text-3xl font-black italic text-green-500">Up to +15%</div>
                  <div className="text-xs font-bold text-gray-500 uppercase mt-1">Fuel Economy Improvement</div>
                </div>
              </div>
              <p className="mt-6 text-[10px] font-bold text-gray-500 uppercase tracking-[0.1em] leading-relaxed">
                Our ECO calibration reduces consumption by optimizing low-end torque delivery and pedal response.
              </p>
            </div>
          </div>
        )}

        {/* Trust features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: ShieldCheck, title: "Dyno Certified", desc: "Software tested on Mustang 4WD dyno" },
            { icon: Clock, title: "1-Hour Delivery", desc: "Expert file delivery within 60 minutes" },
            { icon: Zap, title: "Safe Limits", desc: "Optimized within engine safety tolerances" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl">
              <div className="p-3 bg-white/5 rounded-xl text-neon-red">
                <item.icon size={20} />
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-white">{item.title}</h4>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="glass-card p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-neon-red/10 to-transparent" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase italic tracking-tighter">
              READY TO UNLEASH THE <span className="text-neon-red">POWER?</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
              Register now to access these Stage 1 files and hundreds of other performance solutions 
              expertly crafted for your {brand?.name} {model?.name}.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <GlowButton href="/register" variant="red" className="px-12 py-5 text-lg">
                Create Account
              </GlowButton>
              <GlowButton href="/contact" variant="white" className="px-12 py-5 text-lg">
                Talk to Engineer
              </GlowButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChipTuningInfoPage = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-neon-red/30 border-t-neon-red rounded-full animate-spin" />
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
};

export default ChipTuningInfoPage;
