"use client";

import { motion } from "framer-motion";
import { History, Award, Users, Globe } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";

const stats = [
  { label: "Founded", value: "2014", icon: History },
  { label: "Vehicles Tuned", value: "10,915+", icon: Award },
  { label: "Active Tuners", value: "2,500+", icon: Users },
  { label: "Global Presence", value: "24/7", icon: Globe },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <span className="text-neon-red font-orbitron font-bold tracking-[0.4em] text-xs uppercase block">
              About 3B Performance
            </span>
            <h1 className="text-4xl md:text-7xl font-black leading-tight tracking-tighter uppercase italic">
              ENGINEERING <br />
              <span className="neon-text-gradient">EXCELLENCE</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed font-medium">
              Welcome to 3B Performance, where engineering excellence meets automotive elegance. We are tuning specialists with a deep-rooted passion for precision performance.
            </p>
            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p>
                With years of experience working on some of the world’s most prestigious marques—Mercedes-Benz, BMW, Audi, Porsche, and more—we have made it our mission to redefine what driving feels like.
              </p>
              <p>
                Based in India, our approach is anything but ordinary. At 3B Performance, we offer ECU tuning and performance upgrades tailored to discerning enthusiasts who demand more—more performance, more refinement, more responsiveness, more control.
              </p>
              <p>
                Every tune is a careful orchestration of advanced calibration, cutting-edge tools, and a relentless attention to detail. The result? A vehicle that doesn’t just move—but performs with purpose, power, and poise.
              </p>
              <p className="text-white font-black italic text-lg tracking-widest uppercase">
                WE DON’T JUST MODIFY—WE ELEVATE.
              </p>
            </div>
            <div className="flex gap-6 pt-4">
              <GlowButton href="/contact" variant="red">Contact Us</GlowButton>
              <GlowButton href="/catalog" variant="white">Browse Files</GlowButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-neon-red/10 blur-[100px] rounded-full scale-75" />
            <div className="glass-card aspect-square w-full flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-neon-red/10 via-transparent to-neon-blue/10 animate-pulse" />
              <div className="flex flex-col items-center gap-4 relative z-10 transition-transform duration-700 group-hover:scale-110">
                <div className="w-32 h-32 bg-neon-red rounded-3xl flex items-center justify-center text-5xl font-black italic shadow-[0_0_50px_rgba(255,45,32,0.3)]">3B</div>
                <span className="font-orbitron font-black text-2xl tracking-[0.2em]">EST. 2014</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-y border-white/5 py-20 mb-32">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <stat.icon className="mx-auto text-gray-600 group-hover:text-neon-red transition-colors mb-4" size={32} />
              <p className="text-4xl font-black font-orbitron mb-2 italic">{stat.value}</p>
              <p className="text-xs text-gray-500 uppercase font-black tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="glass-card p-12 text-center max-w-5xl mx-auto mb-32">
          <h2 className="text-3xl font-black mb-8 uppercase italic">Our <span className="text-neon-red">Expertise</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            <div className="space-y-4">
              <h4 className="font-orbitron font-black text-sm text-neon-blue mb-2 tracking-widest uppercase">Expert Engineers</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                We are a dynamic team of engineers who have been working on ECU calibration for more than 10 years.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-orbitron font-black text-sm text-neon-red mb-2 tracking-widest uppercase">Multi-Platform Tuning</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                We offer the highest-quality tuning service for both ECU and TCU for various vehicles, such as Cars, bikes, Agricultural, Boat, and Jet Ski, Buses, Production machines, and Trucks.
              </p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5">
            <p className="text-gray-400 font-bold italic tracking-wider">
              &quot;We offer the best quality service at a reasonable price point.&quot;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
