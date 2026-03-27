"use client";

import { useState, useEffect } from "react";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import TuningToolsSection from "@/components/sections/TuningToolsSection";
import VehicleSelector from "@/components/ui/VehicleSelector";
import Image from "next/image";
import LoadingScreen from "@/components/three/LoadingScreen";
import { AnimatePresence, motion } from "framer-motion";
import GlowButton from "@/components/ui/GlowButton";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative bg-black">
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loading" />}
      </AnimatePresence>
      
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <HeroSection />
          
          {/* Vehicle Configuration Section */}
          <section className="relative z-10 -mt-24 pb-20">
            <div className="container mx-auto px-6">
              <VehicleSelector />
            </div>
          </section>

          <ServicesSection />
          
          <TuningToolsSection />
          
          {/* Stats Bar Component Block */}
          <section className="bg-deep-black py-20 border-y border-white/5">
            <div className="container mx-auto px-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                {[
                  { label: "Files Delivered", value: "5,000+" },
                  { label: "ECU Families", value: "120+" },
                  { label: "Workshops", value: "1,200+" },
                  { label: "Success Rate", value: "99.9%" },
                ].map((stat, i) => (
                  <div key={i} className="group">
                    <p className="text-3xl md:text-5xl font-black font-orbitron mb-2 group-hover:text-neon-red transition-colors">
                      {stat.value}
                    </p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <HowItWorksSection />

          {/* Performance Visualization Section */}
          <section className="py-32 bg-deep-black overflow-hidden">
            <div className="container mx-auto px-6">
              <div className="flex flex-col lg:flex-row items-center gap-20">
                <div className="lg:w-1/2 space-y-8">
                  <span className="text-neon-blue font-orbitron font-bold tracking-[0.3em] text-xs uppercase">
                    Data Driven Results
                  </span>
                  <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
                    PRECISION <br />
                    <span className="neon-text-gradient">CALIBRATION</span>
                  </h2>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    Our performance charts aren&apos;t just marketing materials. We test every software 
                    revision on our internal 4WD Dyno to ensure perfect AFR, reliability, and 
                    the smoothest possible power delivery.
                  </p>
                  <GlowButton href="/catalog" variant="blue">
                    Explore Gains
                  </GlowButton>
                </div>
                <div className="lg:w-1/2 w-full relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue to-neon-red rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                  <div className="relative glass-card overflow-hidden rounded-2xl border border-white/10">
                    <Image 
                      src="/images/dyno-test.png" 
                      alt="4WD Dyno Calibration"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-neon-red animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Live Dyno Session 0915</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-neon-red/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
            <div className="container mx-auto px-6 relative z-10 text-center py-20">
              <h2 className="text-4xl md:text-7xl font-black mb-8">
                READY TO <span className="neon-text-gradient">EVOLVE?</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-12">
                Join thousands of tuners and enthusiasts. Get professional grade ECU files 
                delivered to your inbox in under an hour.
              </p>
              <GlowButton href="/register" variant="red" className="px-12 py-5 text-lg">
                Start Tuning Now
              </GlowButton>
            </div>
          </section>
        </motion.div>
      )}
    </main>
  );
}
