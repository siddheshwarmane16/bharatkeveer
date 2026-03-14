import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { CheckCircle, Home, Heart, Sparkles, Award } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import confetti from "canvas-confetti";

export function ThankYou() {
  useEffect(() => {
    const duration = 5000;
    const end = Date.now() + duration;
    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 80,
        origin: { x: 0, y: 0.65 },
        colors: ['#10b981', '#f59e0b', '#ffffff', '#0ea5e9']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 80,
        origin: { x: 1, y: 0.65 },
        colors: ['#10b981', '#f59e0b', '#ffffff', '#0ea5e9']
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);
  
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#020617] relative overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05),transparent_70%)]" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/4 -right-1/4 w-full h-full bg-emerald-500/10 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-1/4 -left-1/4 w-full h-full bg-accent/10 rounded-full blur-[150px]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
        className="w-full max-w-3xl relative z-10"
      >
        <div className="bg-slate-900/40 backdrop-blur-3xl rounded-[4rem] border border-white/10 shadow-[0_64px_128px_-32px_rgba(0,0,0,0.8)] overflow-hidden text-center relative p-12 sm:p-24">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 via-white to-accent" />
          
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.3 }}
            className="inline-flex items-center justify-center w-36 h-36 rounded-[2.5rem] bg-emerald-500/10 border border-emerald-500/20 mb-14 relative group"
          >
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0, 0.2] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-emerald-500 rounded-[2.5rem] blur-3xl"
            />
            <div className="w-24 h-24 rounded-[1.5rem] bg-emerald-500 flex items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.5)] relative">
              <CheckCircle className="w-12 h-12 text-slate-950" />
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-5xl sm:text-7xl font-black text-white tracking-tighter uppercase italic leading-none mb-8"
          >
            Transmission <span className="text-emerald-500">Confirmed</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-xl font-bold text-slate-400 max-w-lg mx-auto mb-16 uppercase tracking-widest leading-relaxed"
          >
            Your initiative has been logged into the secure core. Clearance for frontline deployment is now in progress.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 }}
              className="p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 flex flex-col items-center gap-4 hover:bg-white/[0.04] transition-all group"
            >
              <Award className="w-10 h-10 text-accent group-hover:scale-110 transition-transform" />
              <div className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-600">Protocol Status</div>
              <div className="text-sm font-black text-white uppercase tracking-[0.2em]">Awaiting Uplink Audit</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 flex flex-col items-center gap-4 hover:bg-white/[0.04] transition-all group"
            >
              <Heart className="w-10 h-10 text-emerald-500 group-hover:scale-110 transition-transform" />
              <div className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-600">Strategic Impact</div>
              <div className="text-sm font-black text-white uppercase tracking-[0.2em]">Morale Synchronized</div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to="/" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto h-16 px-12 rounded-2xl bg-emerald-500 text-slate-950 font-black uppercase tracking-[0.3em] hover:bg-white transition-all text-[10px] flex items-center justify-center gap-4">
                <Home className="w-4 h-4" /> Operations Hub
              </Button>
            </Link>
            <Link to="/send-message" className="w-full sm:w-auto">
              <Button variant="ghost" className="w-full sm:w-auto h-16 px-12 rounded-2xl border border-white/10 text-white font-black uppercase tracking-[0.3em] hover:bg-white/5 text-[10px]">
                Create New Dispatch
              </Button>
            </Link>
          </motion.div>

          <div className="mt-20 pt-12 border-t border-white/5">
            <blockquote className="text-sm font-black text-slate-600 uppercase tracking-widest italic mb-6 leading-relaxed">
              "Fortitude in Every Word. Honor in Every Message."
            </blockquote>
            <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-emerald-500/5 border border-emerald-500/10">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              <p className="text-[9px] font-black uppercase tracking-[0.5em] text-emerald-500/80 leading-none">Aura of Valor Communication Core</p>
              <Sparkles className="w-4 h-4 text-emerald-500" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}