"use client";

import { motion } from "framer-motion";
import { SERVICES_DATA } from "@/lib/servicesData";
import { 
  Zap, 
  Settings, 
  ShieldCheck, 
  Activity, 
  Target, 
  Lock,
  Gauge,
  Flame,
  FileText,
  Music,
  ArrowUpRight,
  Droplets,
  Leaf,
  ShieldAlert,
  Power
} from "lucide-react";

import GlowButton from "@/components/ui/GlowButton";

const IconMap: Record<string, any> = {
  Zap, Settings, ShieldCheck, Activity, Target, Lock, Gauge, Flame, FileText, Music, ArrowUpRight, Droplets, Leaf, ShieldAlert, Power
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-neon-red font-orbitron font-bold tracking-[0.3em] text-xs uppercase mb-4 block"
          >
            Our Expertise
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-black mb-6 leading-tight tracking-tighter"
          >
            PRECISION <br />
            <span className="neon-text-gradient">SOLUTIONS.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-xl leading-relaxed"
          >
            From entry-level performance gains to complex motorsport software engineering, 
            we provide the industry&apos;s most reliable and powerful tuning files.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, i) => {
            const Icon = IconMap[service.icon] || Settings;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.1 }}
                className="glass-card p-10 group hover:border-neon-red/50 transition-all duration-500"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <Icon size={32} className="text-neon-red" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-white/5 rounded-full text-gray-400 border border-white/5">
                    {service.category}
                  </span>
                </div>
                <h3 className="text-2xl font-black mb-4 tracking-tight group-hover:text-neon-red transition-colors">
                  {service.name}
                </h3>
                <p className="text-gray-500 mb-8 leading-relaxed text-sm h-12 line-clamp-2">
                  {service.description}
                </p>
                
                <div className="mb-10 p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] text-gray-500 uppercase font-black">Service Fee</span>
                    <span className="text-neon-blue font-orbitron font-bold text-sm">{service.creditPrice} Credits</span>
                  </div>
                </div>

                <GlowButton href="/register" variant="white" className="w-full">
                  Get Started
                </GlowButton>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 p-12 md:p-20 rounded-[3rem] bg-gradient-to-br from-neon-red/20 to-transparent border border-white/10 relative overflow-hidden"
        >
          <div className="relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-8">
              CAN&apos;T FIND A <span className="neon-text-gradient">SERVICE?</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              We offer hundreds of specific software modules. If you need something specialized, 
              our engineering team can develop a custom solution for your project.
            </p>
            <GlowButton href="/login" variant="red" className="px-12">
              Contact Engineering
            </GlowButton>
          </div>
          {/* Background Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-red/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-blue/5 blur-[100px] rounded-full" />
        </motion.div>
      </div>
    </div>
  );
}
