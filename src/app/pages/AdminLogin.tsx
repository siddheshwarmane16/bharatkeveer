import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Shield, Lock, User, AlertCircle } from "lucide-react";
import { motion } from "motion/react";

export function AdminLogin() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    if (credentials.username === "admin" && credentials.password === "admin123") {
      localStorage.setItem('adminLoggedIn', 'true');
      navigate('/admin/dashboard');
    } else {
      setError("Authorization denied. Invalid security credentials.");
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#020617] relative overflow-hidden">
      {/* Tactical Background Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.03),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
        <motion.div
          animate={{
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,rgba(16,185,129,0.05),transparent_40%)]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg relative z-10"
      >
        <div className="bg-slate-900/40 backdrop-blur-3xl rounded-[3.5rem] shadow-[0_64px_128px_-16px_rgba(0,0,0,0.8)] overflow-hidden border border-white/10">
          <div className="p-12 text-center relative border-b border-white/5">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-emerald-500 to-accent" />
            <motion.div
              initial={{ rotateY: 180, scale: 0.8 }}
              animate={{ rotateY: 0, scale: 1 }}
              transition={{ duration: 1.2, type: "spring", bounce: 0.4 }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-[2rem] bg-white/[0.03] border border-white/10 mb-8 relative group"
            >
              <div className="absolute inset-0 bg-accent/20 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <Shield className="w-10 h-10 text-accent group-hover:scale-110 transition-transform" />
            </motion.div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic leading-none mb-3">Sector Lockdown</h1>
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-accent/5 border border-accent/20">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-[9px] font-black text-accent uppercase tracking-[0.4em]">Level 5 Clearance Required</span>
            </div>
          </div>

          <div className="p-12 pt-14">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] pl-6 flex items-center gap-2">
                  <User className="w-3 h-3 text-accent" /> Command Identifier
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    required
                    className="w-full h-16 bg-[#020617]/50 border-white/5 rounded-2xl px-8 font-black text-sm text-white uppercase tracking-widest placeholder:text-slate-800 focus:border-accent/40 focus:ring-0 transition-all"
                    placeholder="Enter ID"
                    value={credentials.username}
                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] pl-6 flex items-center gap-2">
                  <Lock className="w-3 h-3 text-accent" /> Authorization Key
                </label>
                <div className="relative group">
                  <input
                    type="password"
                    required
                    className="w-full h-16 bg-[#020617]/50 border-white/5 rounded-2xl px-8 font-black text-sm text-white tracking-[0.5em] placeholder:tracking-widest placeholder:text-slate-800 focus:border-accent/40 focus:ring-0 transition-all font-mono"
                    placeholder="••••••••"
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  />
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center gap-4 text-red-500"
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <span className="text-[10px] font-black uppercase tracking-widest leading-relaxed">{error}</span>
                </motion.div>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-20 bg-emerald-500 hover:bg-white text-slate-950 font-black uppercase tracking-[0.3em] rounded-2xl text-xs flex items-center justify-center gap-4 shadow-[0_20px_40px_-12px_rgba(16,185,129,0.4)] disabled:opacity-50 transition-all"
              >
                {isLoading ? (
                  <motion.div 
                    animate={{ rotate: 360 }} 
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-6 h-6 border-4 border-slate-900/30 border-t-slate-900 rounded-full"
                  />
                ) : (
                  <>Initiate Uplink <Shield className="w-4 h-4" /></>
                )}
              </Button>
            </form>

            <div className="mt-14 pt-10 border-t border-white/5 flex items-center justify-between">
              <span className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">Encrypted Session</span>
              <div className="flex gap-2">
                {[1, 2, 3].map(i => (
                  <motion.div 
                    key={i} 
                    animate={{ opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                    className="w-2 h-1 rounded-full bg-accent" 
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 p-8 bg-white/[0.02] backdrop-blur-3xl rounded-[2.5rem] border border-white/5 text-center group hover:bg-white/[0.04] transition-all"
        >
          <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em] mb-4">Internal Comm Logs</p>
          <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-[#020617]/50 border border-white/5">
             <code className="text-[10px] text-accent font-black tracking-widest uppercase italic">
              ID: admin | KEY: admin123
            </code>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}