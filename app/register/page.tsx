"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import GlowButton from "@/components/ui/GlowButton";
import { Mail, Lock, User, ShieldCheck } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");
    const name = formData.get("name");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      });

      if (res.ok) {
        router.push("/login?registered=true");
      } else {
        const data = await res.text();
        setError(data || "Something went wrong");
      }
    } catch {
      setError("Failed to register. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-black px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-red/5 rounded-full blur-[120px] -z-10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-lg p-10"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black italic mb-2">JOIN THE <span className="text-neon-red">ELITE</span></h1>
          <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Start your tuning journey</p>
        </div>

        {error && (
          <div className="bg-neon-red/10 border border-neon-red/20 text-neon-red px-4 py-3 rounded-xl text-sm font-bold mb-6 flex items-center gap-2">
            <ShieldCheck size={18} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-orbitron font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  name="name"
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-neon-red transition-all text-sm"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-orbitron font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-neon-red transition-all text-sm"
                  placeholder="tuner@3bperformance.com"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-orbitron font-bold text-gray-400 uppercase tracking-widest">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                name="password"
                type="password"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-neon-red transition-all text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5">
            <input type="checkbox" required className="accent-neon-red w-4 h-4" />
            <p className="text-[10px] text-gray-400 leading-tight">
              I agree to the <Link href="#" className="text-neon-red hover:underline font-bold">Terms of Service</Link> and 
              verify that I am a professional tuner.
            </p>
          </div>

          <GlowButton 
            type="submit" 
            variant="red" 
            className="w-full py-5 text-lg" 
            disabled={isLoading}
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </GlowButton>
        </form>

        <p className="text-center mt-8 text-sm text-gray-400">
          Already have an account? <Link href="/login" className="text-white hover:text-neon-red font-bold transition-colors">Sign in here</Link>
        </p>
      </motion.div>
    </div>
  );
}
