"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck, Zap, Server } from "lucide-react";
import GlowButton from "@/components/ui/GlowButton";

const plans = [
  {
    name: "Starter Pack",
    price: "₹10,999",
    credits: "10 Credits",
    description: "Ideal for enthusiasts. Works out to ₹1,100 per credit.",
    features: ["Stage 1: 5 Credits", "DTC Delete: 2 Credits", "VMAX Removal: 2 Credits", "60 Min Delivery", "Standard Support"],
    color: "white",
    popular: false,
  },
  {
    name: "Tuner Pack",
    price: "₹34,999",
    credits: "50 Credits",
    description: "Best for workshops. Works out to ₹700 per credit.",
    features: ["Stage 1/2/3 Support", "Gearbox/TCU Tuning", "Priority Dashboard", "Bulk File Upload", "Priority Support"],
    color: "racing-orange",
    popular: true,
  },
  {
    name: "Master Pack",
    price: "₹79,499",
    credits: "150 Credits",
    description: "Professional scale. Works out to ₹530 per credit.",
    features: ["White-label Portal", "API Access", "Dedicated Engineer", "Unlimited Storage", "Custom WinOLS Integration"],
    color: "blue",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-racing-orange font-orbitron font-bold tracking-[0.4em] text-xs uppercase mb-4 block"
          >
            Credit Packages
          </motion.span>
          <h1 className="text-4xl md:text-7xl font-black mb-6">FUEL YOUR <span className="text-racing-orange">CREDITS</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Purchase credit packs for maximum flexibility. Credits never expire and can be used for any tuning service.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-10 flex flex-col relative ${plan.popular ? "border-neon-red/40 scale-105 z-10" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-racing-orange text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold font-orbitron mb-2 uppercase tracking-tighter">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-5xl font-black italic">{plan.price}</span>
                </div>
                <div className="text-racing-orange text-sm font-black uppercase tracking-widest mb-4">
                  {plan.credits}
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-3 text-sm">
                    <Check className="text-racing-orange shrink-0" size={16} />
                    <span className="text-gray-300">{feat}</span>
                  </div>
                ))}
              </div>

              <GlowButton href="/register" variant={plan.color as "white" | "red" | "blue" | "racing-orange"} className="w-full">
                Get Started
              </GlowButton>
            </motion.div>
          ))}
        </div>

        {/* Comparison section teaser */}
        <div className="mt-32 p-12 glass-card flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex gap-10">
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="text-neon-red" size={40} />
              <span className="text-[10px] font-black uppercase tracking-widest">Secured</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Zap className="text-neon-blue" size={40} />
              <span className="text-[10px] font-black uppercase tracking-widest">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Server className="text-neon-orange" size={40} />
              <span className="text-[10px] font-black uppercase tracking-widest">24/7 Uptime</span>
            </div>
          </div>
          <div className="text-right">
            <h3 className="text-2xl font-bold mb-2">Custom Integration?</h3>
            <p className="text-gray-500 mb-6 underline cursor-pointer hover:text-white transition-colors">Contact us for custom EVC WinOLS & Portal API setups</p>
          </div>
        </div>
      </div>
    </div>
  );
}
