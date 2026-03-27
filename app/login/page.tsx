"use client";

import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import GlowButton from "@/components/ui/GlowButton";
import { Mail, Lock, ShieldCheck, AlertCircle } from "lucide-react";
import { FaGithub, FaGoogle } from "react-icons/fa";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (searchParams?.get("registered")) {
      setSuccess("Account created successfully! Please sign in.");
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError(res.error === "CredentialsSignin" ? "Invalid email or password" : res.error);
      } else {
        router.push("/dashboard");
      }
    } catch {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-black px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-red/5 rounded-full blur-[120px] -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md p-10"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black italic mb-2">WELCOME <span className="text-neon-red">BACK</span></h1>
          <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Access your tuning portal</p>
        </div>

        {success && (
          <div className="bg-neon-blue/10 border border-neon-blue/20 text-neon-blue px-4 py-3 rounded-xl text-sm font-bold mb-6 flex items-center gap-2">
            <ShieldCheck size={18} /> {success}
          </div>
        )}

        {error && (
          <div className="bg-neon-red/10 border border-neon-red/20 text-neon-red px-4 py-3 rounded-xl text-sm font-bold mb-6 flex items-center gap-2">
            <AlertCircle size={18} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-orbitron font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                name="email"
                type="email"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-neon-red transition-all"
                placeholder="name@company.com"
              />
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
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-neon-red transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
              <input type="checkbox" className="accent-neon-red" /> Remember me
            </label>
            <Link href="#" className="text-neon-red hover:underline font-bold">Forgot Password?</Link>
          </div>

          <GlowButton 
            type="submit" 
            variant="red" 
            className="w-full py-4 mt-4"
            disabled={isLoading}
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </GlowButton>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-black/50 px-2 text-gray-500 backdrop-blur-md">Or continue with</span></div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button 
            type="button" 
            onClick={() => signIn("google")}
            className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 rounded-xl py-3 hover:bg-white/10 transition-all text-sm font-bold"
          >
            <FaGoogle size={18} /> Google
          </button>
          <button 
            type="button"
            onClick={() => signIn("github")}
            className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 rounded-xl py-3 hover:bg-white/10 transition-all text-sm font-bold"
          >
            <FaGithub size={18} /> GitHub
          </button>
        </div>

        <p className="text-center mt-8 text-sm text-gray-500">
          Don&apos;t have an account? <Link href="/register" className="text-white hover:text-neon-red font-bold transition-colors">Register here</Link>
        </p>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-32 flex items-center justify-center bg-black text-white font-orbitron italic">LOADING AUTH...</div>}>
      <LoginContent />
    </Suspense>
  );
}
