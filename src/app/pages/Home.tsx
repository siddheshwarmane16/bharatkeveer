import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { 
  Shield, 
  Send, 
  CheckCircle, 
  Users, 
  Heart,
  Mail,
  FileCheck,
  Award,
  Star,
  TrendingUp,
  Target,
  Zap
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import heroImage from "@/app/assets/hero-soldiers.jpg";

// Animated Counter Component
function AnimatedCounter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    const steps = 50;
    const increment = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [isInView, target, duration]);
  
  return <span ref={ref}>{count.toLocaleString()}</span>;
}

// Floating Element Component
function FloatingElement({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      animate={{
        y: [0, -20, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  const [liveStats, setLiveStats] = useState({
    messagesSent: 12847,
    soldiersReached: 8543,
    activeCitizens: 6234,
    successRate: 98
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/messages");
        const data = await res.json();
        if (Array.isArray(data)) {
          const approved = data.filter((m: any) => m.status === 'approved').length;
          setLiveStats(prev => ({
            ...prev,
            messagesSent: prev.messagesSent + approved,
            soldiersReached: prev.soldiersReached + Math.floor(approved * 0.8),
            activeCitizens: prev.activeCitizens + data.length
          }));
        }
      } catch (err) {
        console.log("Using local fallback stats");
      }
    };
    fetchStats();
  }, []);
  
  return (
    <div className="min-h-screen bg-[#020617] text-white">
      {/* Cinematic Hero */}
      <section className="relative h-[110vh] flex items-center justify-center overflow-hidden">
        {/* Parallax Background */}
        <motion.div 
          style={{ y: heroY }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020617]/80 to-[#020617]" />
          <ImageWithFallback
            src={heroImage}
            alt="Indian Army Heroes"
            className="w-full h-full object-cover scale-110 blur-[2px]"
          />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        </motion.div>

        {/* Floating Intelligence HUD */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-10 w-64 h-64 border border-white/5 rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 right-10 w-96 h-96 border border-white/5 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(16,185,129,0.1),transparent_70%)]" />
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <motion.div
            style={{ opacity: heroOpacity }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mb-12 shadow-2xl">
              <Shield className="w-4 h-4 text-accent" />
              <span className="text-[10px] font-black tracking-[0.5em] text-white/50 uppercase">Operational Status: Online</span>
              <div className="flex gap-1">
                {[1, 2, 3].map(i => <div key={i} className="w-1 h-1 rounded-full bg-accent/40" />)}
              </div>
            </div>

            <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase italic leading-[0.8] mb-12">
              <span className="block text-white">Duty</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent/50">Honor</span>
              <span className="block text-white">Gratitude</span>
            </h1>

            <p className="text-lg md:text-2xl text-slate-400 font-medium max-w-3xl mx-auto mb-16 leading-relaxed">
              Every message you send is a tactical morale booster reaching the bravehearts stationed at the highest frontiers of our nation.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link to="/send-message">
                <Button className="h-20 px-12 rounded-[2rem] bg-accent text-navy font-black text-xl uppercase tracking-widest shadow-[0_20px_40px_rgba(245,158,11,0.3)] hover:scale-[1.05] transition-all group overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                  <span className="relative flex items-center gap-4">
                    Send Gratitude <Send className="w-6 h-6" />
                  </span>
                </Button>
              </Link>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-white/20" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Communication</span>
                <div className="w-12 h-[1px] bg-white/20" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intelligence Dashboard (Stats) */}
      <section className="py-20 relative bg-[#020617]">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5" />
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: "Messages Dispatched", value: liveStats.messagesSent, icon: Mail, color: "accent" },
              { label: "Frontline Reach", value: liveStats.soldiersReached, icon: Target, color: "emerald-500" },
              { label: "Active Contributors", value: liveStats.activeCitizens, icon: Users, color: "primary" },
              { label: "Mission Success", value: liveStats.successRate, icon: TrendingUp, color: "accent", suffix: "%" },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent border border-white/5 backdrop-blur-xl group hover:border-accent/30 transition-all duration-500"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className={`p-4 rounded-2xl bg-${stat.color}/10 border border-${stat.color}/20 text-accent group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="flex gap-1">
                    {[1, 2].map(i => <div key={i} className="w-1 h-3 rounded-full bg-white/10" />)}
                  </div>
                </div>
                <div className="text-5xl font-black tracking-tighter text-white mb-2">
                  <AnimatedCounter target={stat.value} />{stat.suffix}
                </div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vertical Mission Briefing (Journey) */}
      <section className="py-40 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto mb-24 flex flex-col items-center">
            <div className="w-12 h-1 bg-accent mb-8" />
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic text-center text-white mb-12">
              The <span className="text-accent underline decoration-accent/20 underline-offset-8">Mission</span> Flow
            </h2>
            <p className="text-lg text-slate-400 font-medium text-center max-w-2xl px-4">
              Our automated system ensures your words are delivered with the speed and security our soldiers deserve.
            </p>
          </div>

          <div className="space-y-32">
            {[
              { 
                title: "Portal Submission", 
                desc: "Your gratitude is captured through our secure tactical interface, ensuring data integrity and verified identity.", 
                icon: Mail,
                highlight: "Phase 01"
              },
              { 
                title: "Command Review", 
                desc: "Our vetting team meticulously audits every message to uphold the dignity and morale of the Indian Armed Forces.", 
                icon: Shield,
                highlight: "Phase 02"
              },
              { 
                title: "Frontline Dispatch", 
                desc: "Approved intelligence dispatches are delivered to remote outposts, creating an emotional bridge that spans the nation.", 
                icon: Zap,
                highlight: "Phase 03"
              }
            ].map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16 lg:gap-32`}
              >
                <div className="flex-1 space-y-8">
                  <span className="text-[10px] font-black text-accent uppercase tracking-[0.4em]">{step.highlight}</span>
                  <h3 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase italic leading-none">{step.title}</h3>
                  <p className="text-xl text-slate-400 leading-relaxed font-medium">
                    {step.desc}
                  </p>
                  <motion.div whileHover={{ x: 10 }} className="inline-flex items-center gap-4 text-xs font-black text-white uppercase tracking-widest cursor-pointer">
                    Read Operational Protocol <Target className="w-4 h-4 text-accent" />
                  </motion.div>
                </div>
                <div className="flex-1 w-full relative">
                  <div className="aspect-square rounded-[3rem] bg-gradient-to-br from-white/10 to-transparent border border-white/5 flex items-center justify-center p-20 shadow-2xl relative group">
                    <div className="absolute inset-0 bg-primary/5 rounded-[3rem] blur-3xl group-hover:bg-accent/5 transition-all" />
                    <step.icon className="w-full h-full text-slate-700 group-hover:text-accent transition-all duration-700 relative z-10" />
                  </div>
                  {/* Decorative line */}
                  {idx < 2 && (
                    <div className="absolute top-full left-1/2 w-[1px] h-32 bg-gradient-to-b from-white/10 to-transparent hidden lg:block" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Recruitment / CTA */}
      <section className="py-40 bg-gradient-to-b from-[#020617] to-[#064e3b]/20 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-slate-900/60 rounded-[4rem] border border-white/10 p-12 lg:p-24 text-center backdrop-blur-3xl shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
              <Shield className="w-64 h-64" />
            </div>
            
            <motion.div
              whileInView={{ scale: [0.9, 1] }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white uppercase italic leading-[0.9] mb-12">
                Join the <span className="text-accent underline decoration-accent/20 underline-offset-[12px]">Battalion</span> of Gratitude
              </h2>
              <p className="text-xl text-slate-400 font-medium mb-16 px-4">
                Your message is more than just text—it's a testament of national unity and respect. Stand with them as they stand for us.
              </p>
              <Link to="/send-message">
                <Button className="h-24 px-16 rounded-full bg-white text-navy font-black text-2xl uppercase tracking-tighter hover:bg-slate-200 hover:scale-[1.05] transition-all shadow-2xl">
                  Message Dispatched <Shield className="w-8 h-8 ml-4 fill-primary text-primary" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}