"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlowButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "red" | "blue" | "orange" | "white" | "racing-orange";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

const GlowButton = ({
  children,
  href,
  onClick,
  variant = "red",
  className,
  type = "button",
  disabled = false,
}: GlowButtonProps) => {
  const variants = {
    red: "bg-neon-red/10 border-neon-red text-neon-red hover:bg-neon-red hover:text-white neon-glow-red",
    blue: "bg-neon-blue/10 border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-white neon-glow-blue",
    orange: "bg-neon-orange/10 border-neon-orange text-neon-orange hover:bg-neon-orange hover:text-white",
    "racing-orange": "bg-racing-orange/10 border-racing-orange text-racing-orange hover:bg-racing-orange hover:text-white",
    white: "bg-white/10 border-white text-white hover:bg-white hover:text-black",
  };

  const baseStyles = "relative inline-flex items-center justify-center px-8 py-3 font-orbitron text-sm font-bold tracking-widest uppercase transition-all duration-300 border-2 rounded-lg overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";

  if (href) {
    return (
      <Link href={href} className={cn(baseStyles, variants[variant], className)}>
        <span className="relative z-10">{children}</span>
        <motion.div
          className="absolute inset-0 bg-white/20 -translate-x-full skew-x-12 group-hover:translate-x-full transition-transform duration-500"
          transition={{ duration: 0.5 }}
        />
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(baseStyles, variants[variant], className)}
    >
      <span className="relative z-10">{children}</span>
      <motion.div
        className="absolute inset-0 bg-white/20 -translate-x-full skew-x-12 group-hover:translate-x-full transition-transform duration-500"
        transition={{ duration: 0.5 }}
      />
    </button>
  );
};

export default GlowButton;
