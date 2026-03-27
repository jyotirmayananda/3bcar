"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { Zap, Gauge, Leaf, Recycle, Lock, Activity } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";
import Image from "next/image";

const services = [
  {
    title: "Stage 1",
    description: "Effortless power, no extra parts—just smarter performance.",
    icon: Gauge,
    color: "red",
    stats: "Optimized Power",
    image: "/images/service-stage1.png"
  },
  {
    title: "Pop and Bang",
    description: "Turn heads. Make noise. Let your exhaust do the talking.",
    icon: Zap,
    color: "orange",
    stats: "Aural Thrill",
    image: "/images/service-popbang.png"
  },
  {
    title: "ECO tuning",
    description: "More miles, less fuel—drive smarter, save bigger.",
    icon: Leaf,
    color: "green",
    stats: "15% Fuel Saving",
    image: "/images/service-eco.png"
  },
  {
    title: "Emission delete",
    description: "Unblock performance. Remove limits. Breathe free.",
    icon: Recycle,
    color: "blue",
    stats: "Reliable Solution",
  },
  {
    title: "Vmax on/off",
    description: "Top speed control—whether you want more or want it capped.",
    icon: Lock,
    color: "white",
    stats: "Custom Limit",
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0], index: number }) => {
  const Icon = service.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="glass-card p-8 group hover:border-neon-red/50 transition-all duration-500 relative overflow-hidden flex flex-col h-full"
    >
      {service.image && (
        <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
          <Image 
            src={service.image} 
            alt={service.title} 
            fill 
            className="object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>
      )}

      <div className="relative z-10 flex flex-col h-full">
        <div className={`absolute top-0 right-0 w-32 h-32 bg-neon-${service.color}/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-neon-${service.color}/10 transition-colors`} />
        
        <div className={`w-14 h-14 rounded-xl bg-neon-${service.color}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
          <Icon size={28} className={`text-neon-${service.color}`} />
        </div>

        <h3 className="text-xl font-bold mb-3 tracking-wide">{service.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {service.description}
        </p>

        <div className="flex items-center justify-between border-t border-white/5 pt-6 mt-auto">
          <span className={`text-xs font-orbitron font-bold tracking-widest text-neon-${service.color}`}>
            {service.stats}
          </span>
          <button className="text-white hover:text-neon-red transition-colors">
            <Activity size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  return (
    <section ref={sectionRef} className="py-24 bg-deep-black relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-red/20 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-neon-red font-orbitron font-bold tracking-[0.3em] text-xs uppercase mb-4 block"
            >
              Our Expertise
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
              BEYOND THE <br />
              <span className="neon-text-gradient">LIMITS</span>
            </h2>
          </div>
          <div className="flex gap-4">
            <GlowButton href="/services" variant="white" className="px-6 py-2">
              View All Services
            </GlowButton>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
