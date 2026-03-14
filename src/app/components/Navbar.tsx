import { Link, useLocation } from "react-router";
import { Shield, Menu, X, Flame } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'h-20 bg-background/60 backdrop-blur-2xl border-b border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]' 
          : 'h-28 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Brand Identity */}
        <Link to="/" className="flex items-center gap-4 group relative">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full group-hover:bg-accent/30 transition-colors" />
            <div className="relative bg-gradient-to-br from-primary to-primary-foreground/20 p-2.5 rounded-2xl border border-white/10 shadow-2xl">
              <Flame className="h-7 w-7 text-[#FF9933]" />
            </div>
          </motion.div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-white uppercase italic leading-none">
              <span className="text-[#FF9933]">Bharat</span>
              <span className="text-white">Ke</span>
              <span className="text-[#138808]">Veer</span>
            </span>
            <div className="flex items-center gap-2 mt-1.5 overflow-hidden h-3">
              <motion.div 
                animate={{ x: [-100, 100] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-12 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent"
              />
              <span className="text-[9px] font-black tracking-[0.3em] text-slate-500 uppercase whitespace-nowrap">Tactical Communication Portal</span>
            </div>
          </div>
        </Link>

        {/* Tactical Navigation (Desktop) */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex items-center gap-1 bg-white/5 p-1.5 rounded-2xl border border-white/5 backdrop-blur-md">
            {[
              { name: 'Home', path: '/' },
              { name: 'Send Message', path: '/send-message' },
            ].map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className="relative px-6 py-2.5 overflow-hidden rounded-xl group"
              >
                {isActive(link.path) && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-primary shadow-[inset_0_0_20px_rgba(0,0,0,0.2)]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className={`relative text-xs font-black uppercase tracking-widest transition-colors duration-300 ${ 
                  isActive(link.path) ? 'text-white' : 'text-slate-400 group-hover:text-white'
                }`}>
                  {link.name}
                </span>
              </Link>
            ))}
          </div>

          <div className="h-8 w-[1px] bg-white/10" />

          <Link to="/admin/login">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                variant="ghost" 
                className="h-12 px-8 rounded-2xl bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 hover:border-white/20 shadow-2xl overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                <span className="relative flex items-center gap-2">
                  Command Center <Shield className="w-3 h-3 text-accent" />
                </span>
              </Button>
            </motion.div>
          </Link>
        </div>

        {/* Mobile Command Toggle */}
        <motion.button 
          whileTap={{ scale: 0.9 }}
          className="lg:hidden w-12 h-12 flex items-center justify-center bg-white/5 rounded-2xl border border-white/10"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <AnimatePresence mode="wait">
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </AnimatePresence>
        </motion.button>
      </div>
      
      {/* Mobile Command Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[-1]"
            />
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="absolute top-24 right-6 left-6 bg-slate-900/90 rounded-[2rem] border border-white/10 p-8 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Shield className="w-32 h-32" />
              </div>
              <div className="flex flex-col gap-6 relative z-10">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Quick Access</span>
                {[
                  { name: 'Home', path: '/' },
                  { name: 'Send Message', path: '/send-message' },
                ].map((link) => (
                  <Link 
                    key={link.path}
                    to={link.path} 
                    className={`text-2xl font-black uppercase tracking-tighter ${ isActive(link.path) ? 'text-accent' : 'text-white' }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                
                <div className="h-px bg-white/10 my-4" />
                
                <Link to="/admin/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full h-16 rounded-2xl bg-accent text-navy font-black text-xs uppercase tracking-widest hover:bg-accent/90">
                    Administrator Login
                  </Button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}