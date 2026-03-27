"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Orbitron } from "next/font/google";

const orbitron = Orbitron({ subsets: ["latin"] });

// Static background particles to satisfy React 19 lint rules
// Static background particles to satisfy React 19 lint rules
const ATMOSPHERIC_PARTICLES = Array.from({ length: 20 }).map(() => ({
  x: Math.random() * 100, // as percentage
  y: Math.random() * 100, // as percentage
  duration: Math.random() * 2 + 1,
  delay: Math.random() * 2,
}));

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setIsMounted(true));
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(timer);
          return 100;
        }
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 100);
      });
    }, 100);

    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-neon-red/5 blur-[100px] rounded-full scale-150" />

      {/* Speedometer Animation */}
      <div className="relative w-64 h-64 mb-12">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="2"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#FF2D20"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="283"
            strokeDashoffset={283 - (283 * progress) / 100}
            transition={{ duration: 0.5 }}
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`${orbitron.className} text-4xl font-bold italic text-white`}>
            {Math.round(progress)}
          </span>
          <span className="text-[10px] text-neon-red font-bold tracking-[0.3em] uppercase mt-1">
            Reving Up
          </span>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-neon-red rounded flex items-center justify-center text-white font-bold skew-x-12">
            <span className="-skew-x-12">3B</span>
          </div>
          <h2 className={`${orbitron.className} text-xl tracking-tighter text-white font-black`}>
            PERFORMANCE <span className="text-neon-red">TUNING</span>
          </h2>
        </div>
        
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-neon-red"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest animate-pulse">
          Optimizing ECU Parameters...
        </p>
      </div>

      {/* Atmospheric Particles */}
      {isMounted && ATMOSPHERIC_PARTICLES.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white/20 rounded-full"
          initial={{ 
            x: `${particle.x}%`, 
            y: `${particle.y}%`,
            opacity: 0 
          }}
          animate={{ 
            y: [null, -100],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: particle.duration, 
            repeat: Infinity,
            delay: particle.delay
          }}
        />
      ))}
    </motion.div>
  );
};

export default LoadingScreen;
