"use client";

import { motion } from "framer-motion";
import { Search, Filter, ArrowRight, Activity } from "lucide-react";
import { useState } from "react";
import GlowButton from "@/components/ui/GlowButton";

const vehicles = [
  { id: 1, make: "BMW", model: "M3 (G80)", engine: "3.0 TwinPower Turbo", year: "2021+", stock: 510, tuned: 630, torque: 750 },
  { id: 2, make: "Audi", model: "RS6 (C8)", engine: "4.0 V8 Bi-Turbo", year: "2020+", stock: 600, tuned: 720, torque: 950 },
  { id: 3, make: "Mercedes", model: "A45S AMG", engine: "2.0 Turbo", year: "2019+", stock: 421, tuned: 480, torque: 580 },
  { id: 4, make: "Volkswagen", model: "Golf R (Mk8)", engine: "2.0 TSI", year: "2021+", stock: 320, tuned: 380, torque: 500 },
  { id: 5, make: "Porsche", model: "911 Carrera S", engine: "3.0 Flat-6 Turbo", year: "2019+", stock: 450, tuned: 540, torque: 650 },
  { id: 6, make: "Ford", model: "Mustang GT", engine: "5.0 V8", year: "2018+", stock: 460, tuned: 500, torque: 600 },
];

const CatalogPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="pt-32 pb-20 bg-black min-h-screen">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-black mb-4">VEHICLE <span className="text-racing-orange">CATALOG</span></h1>
          <p className="text-gray-400 max-w-xl">Explore performance gains for your vehicle. Our database covers over 50,000 engine combinations.</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search make, model or engine..."
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-racing-orange outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select className="bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-gray-400 outline-none">
            <option>All Makes</option>
            <option>BMW</option>
            <option>Audi</option>
            <option>Porsche</option>
          </select>
          <GlowButton variant="racing-orange" className="h-full">
            <Filter size={18} className="mr-2" /> Filter
          </GlowButton>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card overflow-hidden group hover:border-racing-orange/50 transition-all duration-500"
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-racing-orange font-orbitron text-xs font-bold tracking-widest">{v.make}</span>
                    <h3 className="text-2xl font-bold mt-1 uppercase">{v.model}</h3>
                    <p className="text-gray-500 text-sm">{v.engine} | {v.year}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-racing-orange group-hover:text-white transition-colors">
                    <Activity size={20} />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="text-center p-3 bg-white/5 rounded-lg border border-white/5">
                    <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Stock</p>
                    <p className="font-orbitron font-bold text-white">{v.stock} hp</p>
                  </div>
                  <div className="text-center p-3 bg-racing-orange/10 rounded-lg border border-racing-orange/20 shadow-[0_0_15px_rgba(255,87,34,0.1)]">
                    <p className="text-[10px] text-racing-orange uppercase font-bold mb-1">Tuned</p>
                    <p className="font-orbitron font-bold text-white">{v.tuned} hp</p>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg border border-white/5">
                    <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Gain</p>
                    <p className="font-orbitron font-bold text-neon-blue">+{v.tuned - v.stock} hp</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Max Torque</span>
                    <span className="text-white font-bold">{v.torque} NM</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-racing-orange w-[75%]" />
                  </div>
                </div>

                <GlowButton href={`/services?id=${v.id}`} variant="white" className="w-full mt-8 py-2">
                  View Full Specs <ArrowRight size={16} className="ml-2" />
                </GlowButton>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;
