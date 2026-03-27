"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import HeroCarScene from "@/components/three/HeroCarScene";
import GlowButton from "@/components/ui/GlowButton";
import { Users, FileText, Globe, Star } from "lucide-react";

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  return (
    <section ref={containerRef} className="relative h-[200vh] bg-black">
      {/* Three.js Background Component */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <HeroCarScene />
      </div>

      {/* Overlay Content */}
      <div className="absolute top-0 left-0 w-full h-screen flex flex-col items-center justify-start pt-[12vh] z-10 pointer-events-none">
        <motion.div 
          style={{ opacity, scale }}
          className="text-center px-6 pointer-events-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <span className="text-neon-red font-orbitron font-bold tracking-[0.5em] text-xs uppercase mb-4 block">
              Precision Engineering
            </span>
            <h1 className="text-5xl md:text-8xl font-black mb-6 leading-none tracking-tighter">
              UNLEASH YOUR <br />
              <span className="neon-text-gradient">ENGINE&apos;S SOUL</span>
            </h1>
            <p className="max-w-xl mx-auto text-gray-400 text-lg mb-10 leading-relaxed font-inter">
              Experience the pinnacle of automotive performance. Custom ECU tuning files 
              developed on our 4WD Dyno for ultimate power, reliability, and precision.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <GlowButton href="/catalog" variant="red">
                Browse Catalog
              </GlowButton>
              <GlowButton href="/login" variant="white">
                File Service
              </GlowButton>
            </div>


          </motion.div>
        </motion.div>

        {/* Real-time Trust Bar */}
        <motion.div
          style={{ opacity }}
          className="absolute bottom-0 left-0 w-full bg-automotive-blue/95 backdrop-blur-md py-3 z-20 pointer-events-auto"
        >
          <div className="container mx-auto px-6 overflow-hidden">
            <div className="flex items-center justify-center gap-8 md:gap-20 animate-marquee whitespace-nowrap">
              {[
                { icon: <Users size={16} />, text: "2,500+ Active Tuners" },
                { icon: <FileText size={16} />, text: "12,400+ Files Processed" },
                { icon: <Globe size={16} />, text: "Global 24/7 Support" },
                { icon: <Star size={16} />, text: "4.9/5 Average Rating" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-white/60 font-orbitron text-[10px] tracking-widest font-bold">
                  <span className="text-racing-orange">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity }}
          className="absolute bottom-20 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
            Scroll to Explore
          </span>
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-neon-red rounded-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Secondary Message - Appears on Scroll */}
      <div className="absolute top-[100vh] left-0 w-full h-screen flex items-center justify-center">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center"
          >
            <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-black">
                REDEFINING <br />
                <span className="text-neon-red">PERFORMANCE</span>
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed">
                Our bespoke remapping process doesn&apos;t just increase horsepower; it transforms the 
                way your vehicle behaves, optimizing delivery across the entire rev range.
              </p>
              <ul className="space-y-4">
                {["4WD Dyno Tested", "Full Custom Calibration", "Lifetime Software Warranty"].map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-white font-orbitron font-bold tracking-wider">
                    <div className="w-2 h-2 bg-neon-red rotate-45" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
