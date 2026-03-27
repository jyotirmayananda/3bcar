"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Upload, Cpu, Download, ArrowRight } from "lucide-react";
import Image from "next/image";

const steps = [
  {
    title: "Upload ECU Data",
    description: "Read your vehicle's ECU using a supported tool and upload the original file to our secure portal.",
    icon: Upload,
    color: "red",
    image: "/images/process-upload.png"
  },
  {
    title: "Precision Calibration",
    description: "Our engineers analyze and optimize over 3000 parameters to build your bespoke performance file.",
    icon: Cpu,
    color: "blue",
    image: "/images/process-calibrate.png"
  },
  {
    title: "Ready for Download",
    description: "Within 60 minutes, your tuned file is ready. Download and write it back to your vehicle.",
    icon: Download,
    color: "orange",
    image: "/images/process-download.png"
  },
];

const HowItWorksSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={containerRef} className="py-32 bg-black relative overflow-hidden">
      {/* Connecting Line */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -z-0 hidden lg:block" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-7xl font-black mb-6">
            THE <span className="text-neon-red">PROCESS</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto uppercase tracking-[0.2em] text-sm font-bold">
            Simplicity meets Extreme Performance
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24 relative">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative glass-card p-8 group hover:border-white/20 transition-all duration-500 overflow-hidden">
                  <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700">
                    <Image 
                      src={step.image} 
                      alt={step.title} 
                      fill 
                      className="object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  </div>

                  <div className="relative z-10 flex flex-col items-center">
                    <div className={`relative w-24 h-24 mb-8 flex items-center justify-center`}>
                      {/* Hexagon Shape Background */}
                      <div className={`absolute inset-0 bg-neon-${step.color}/10 border border-neon-${step.color}/30 rotate-[30deg] rounded-2xl group-hover:rotate-[60deg] transition-transform duration-700`} />
                      <Icon size={40} className={`text-neon-${step.color} relative z-10`} />
                      
                      {/* Step Number Badge */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-black font-orbitron font-black rounded flex items-center justify-center text-xs">
                        0{i + 1}
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold mb-4 tracking-tight uppercase">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed max-w-[280px]">
                      {step.description}
                    </p>
                  </div>

                  {i < steps.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-12 translate-x-1/2 -translate-y-1/2 z-20 opacity-20 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="text-white" size={32} />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Background Text (Samsung Style) */}
        <div className="absolute inset-0 pointer-events-none opactity-[0.02] overflow-hidden">
          <motion.div 
            style={{ x: useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]) }}
            className="text-[200px] font-black whitespace-nowrap text-white/5 pt-20"
          >
            UPLOAD CALIBRATE DOWNLOAD DOMINATE
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
