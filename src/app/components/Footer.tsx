import { Link } from "react-router";
import { Shield, Heart, Flame } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="bg-background pt-32 pb-16 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute -bottom-1/2 -left-1/4 w-full h-full bg-primary/10 rounded-full blur-[160px]" />
        <div className="absolute -top-1/2 -right-1/4 w-full h-full bg-accent/5 rounded-full blur-[160px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 border-b border-white/5 pb-20">
          {/* Brand Vision */}
          <div className="lg:col-span-5 space-y-8">
            <Link to="/" className="inline-flex items-center gap-4 group">
              <div className="bg-white/5 p-3 rounded-2xl border border-white/10 group-hover:bg-primary/20 transition-all duration-500 shadow-2xl">
                <Flame className="h-8 w-8 text-[#FF9933]" />
              </div>
              <span className="text-3xl font-black tracking-tighter text-white uppercase italic">
                <span className="text-[#FF9933]">Bharat</span>
                <span className="text-white">Ke</span>
                <span className="text-[#138808]">Veer</span>
              </span>
            </Link>
            <p className="text-lg text-slate-400 leading-relaxed font-medium max-w-md">
              The premier digital bridge connecting the citizens of India with our frontline defenders. Engineered for gratitude, built for honor.
            </p>
            <div className="flex gap-4">
              {['Facebook', 'Twitter', 'Instagram'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-300 shadow-xl"
                >
                  <span className="text-xs font-black uppercase tracking-widest">{social[0]}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Tactical Links */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12 lg:pl-12">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-8">Navigation</h3>
              <div className="flex flex-col gap-4">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'Send Message', path: '/send-message' },
                  { name: 'Admin Portal', path: '/admin/login' },
                ].map((link) => (
                  <Link 
                    key={link.name}
                    to={link.path} 
                    className="text-sm font-bold text-slate-500 hover:text-white transition-all duration-300 hover:translate-x-2"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent mb-8">Company</h3>
              <div className="flex flex-col gap-4">
                {['About Us', 'Contact', 'Privacy Policy', 'Terms'].map((item) => (
                  <a 
                    key={item}
                    href="#" 
                    className="text-sm font-bold text-slate-500 hover:text-white transition-all duration-300 hover:translate-x-2"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <div className="col-span-2 md:col-span-1">
              <div className="p-8 rounded-[2rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 backdrop-blur-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Shield className="w-16 h-16" />
                </div>
                <h4 className="text-xl font-black text-white mb-2 italic">Support Our Heroes</h4>
                <p className="text-xs text-slate-500 font-bold mb-6">Join the movement of gratitude today.</p>
                <Link to="/send-message">
                  <Button className="w-full h-12 rounded-xl bg-accent text-navy font-black text-[10px] uppercase tracking-widest shadow-2xl hover:scale-[1.05] transition-transform">
                    Send Gratitude
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footnotes */}
        <div className="mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">
            <span>© {new Date().getFullYear()} BharatKeVeer</span>
            <div className="w-1 h-1 rounded-full bg-slate-800" />
            <span>Encrypted Connection</span>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/5 text-[9px] font-black text-slate-500 uppercase tracking-widest"
          >
            Built for India with <Heart className="w-3 h-3 text-red-600 animate-pulse fill-current" /> by Citizens
          </motion.div>
        </div>
      </div>
    </footer>
  );
}