"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";

const tools = [
  { name: "Alientech", count: 876, image: "/images/tool-alientech.png" },
  { name: "Autotuner", count: 426, image: "/images/tool-autotuner.png" },
  { name: "CMD", count: 263, image: "/images/tool-cmd.png" },
  { name: "Magic flex", count: 656, image: "/images/tool-magicflex.png" },
];

const TuningToolsSection = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
            Popular Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col group cursor-pointer"
            >
              <div className="relative aspect-[4/3] mb-6 overflow-hidden rounded-[2rem] bg-zinc-900 border border-white/5 group-hover:border-white/20 transition-all duration-500">
                <Image 
                  src={tool.image} 
                  alt={tool.name} 
                  fill 
                  className="object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                {tool.name}
              </h3>
              
              <div className="flex items-center gap-1.5 mt-auto">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, starIndex) => (
                    <Star 
                      key={starIndex} 
                      size={14} 
                      className={starIndex < 4 ? "fill-yellow-500 text-yellow-500" : "fill-zinc-800 text-zinc-800"} 
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-zinc-500 ml-1">
                  {tool.count}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TuningToolsSection;
