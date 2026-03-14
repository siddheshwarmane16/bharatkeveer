import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { User, Mail, Phone, MessageSquare, Send, Check, AlertCircle, Sparkles, Shield } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";

export function SendMessage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    message: ""
  });
  const [charCount, setCharCount] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focused, setFocused] = useState<Record<string, boolean>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const maxChars = 1000;
  
  const validateField = (name: string, value: string) => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Identity verification required';
        if (value.trim().length < 3) return 'Full identification required';
        return '';
      case 'mobile':
        if (!value) return 'Tactical contact number required';
        if (!/^[0-9]{10}$/.test(value)) return 'Invalid tactical sequence';
        return '';
      case 'email':
        if (!value) return 'Communication channel required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Channel format unrecognized';
        return '';
      case 'message':
        if (!value.trim()) return 'Intelligence report is empty';
        if (value.trim().length < 10) return 'Detailed report required';
        return '';
      default:
        return '';
    }
  };
  
  const handleInputChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
    if (touched[name]) {
      setErrors({ ...errors, [name]: validateField(name, value) });
    }
  };
  
  const handleFocus = (name: string) => setFocused({ ...focused, [name]: true });
  const handleBlur = (name: string) => {
    setFocused({ ...focused, [name]: false });
    setTouched({ ...touched, [name]: true });
    setErrors({ ...errors, [name]: validateField(name, formData[name as keyof typeof formData]) });
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key as keyof typeof formData]);
      if (error) newErrors[key] = error;
    });
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTouched({ fullName: true, mobile: true, email: true, message: true });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const res = await fetch("http://localhost:5000/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#fbbf24', '#020617']
        });
        navigate('/thank-you');
      } else {
        const errorData = await res.json();
        setErrors({ submit: errorData.error || "Tactical link failure. Retrying..." });
      }
    } catch (err) {
      setErrors({ submit: "Global uplink offline. Check connection." });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length <= maxChars) {
      handleInputChange('message', value);
      setCharCount(value.length);
    }
  };

  const renderInputWrapper = (name: string, Icon: any, label: string, children: React.ReactNode) => {
    const isFocused = focused[name];
    const hasValue = !!formData[name as keyof typeof formData];
    const hasError = !!errors[name] && touched[name];
    
    return (
      <div className="relative mb-10 group">
        <div className={`absolute -top-3 left-6 transition-all duration-300 z-10 px-2 ${
          isFocused || hasValue ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}>
          <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded bg-navy border ${
            hasError ? 'border-red-500 text-red-500' : 'border-accent text-accent'
          }`}>
            {label}
          </span>
        </div>
        
        <div className={`absolute left-5 top-4.5 transition-colors duration-300 ${isFocused ? 'text-accent' : 'text-slate-600'} ${hasError ? 'text-red-500' : ''}`}>
          <Icon className="w-5 h-5" />
        </div>

        {children}

        <AnimatePresence>
          {hasError && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="absolute -bottom-6 left-6 flex items-center gap-2 text-[9px] font-black text-red-500 uppercase tracking-[0.1em]"
            >
              <AlertCircle className="w-3 h-3" /> {errors[name]}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tactical Border Accent */}
        <div className={`absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent transition-all duration-700 ${isFocused ? 'w-full opacity-100' : 'w-0 opacity-0'}`} />
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-40 pb-20 bg-[#020617] relative overflow-hidden">
      {/* Tactical Background Grid */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute inset-0 bg-[#020617] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      <div className="max-w-2xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-slate-900/40 rounded-[3rem] border border-white/5 backdrop-blur-2xl overflow-hidden shadow-[0_32px_128px_-16px_rgba(0,0,0,0.8)]"
        >
          {/* Header Section */}
          <div className="p-12 md:p-16 border-b border-white/5 text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 opacity-5">
              <Shield className="w-48 h-48" />
            </div>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-accent animate-ping" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Secure Uplink Established</span>
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic leading-none mb-6">
              Share Your <span className="text-accent">Salute</span>
            </h1>
            <p className="text-slate-500 font-medium leading-relaxed max-w-sm mx-auto">
              Your message will be transmitted through our secure portal directly to frontline commands.
            </p>
          </div>

          {/* Form Section */}
          <div className="p-12 md:p-16">
            <form onSubmit={handleSubmit} className="space-y-4">
              {renderInputWrapper("fullName", User, "Subject Identity",
                <input
                  type="text"
                  className="w-full h-16 pl-14 pr-6 rounded-2xl bg-white/5 border border-white/10 text-white font-bold placeholder-slate-700 focus:border-accent/40 focus:bg-white/[0.08] transition-all outline-none"
                  placeholder="Enter Full Name"
                  value={formData.fullName}
                  onFocus={() => handleFocus('fullName')}
                  onBlur={() => handleBlur('fullName')}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                />
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {renderInputWrapper("mobile", Phone, "Tactical Contact",
                  <input
                    type="tel"
                    className="w-full h-16 pl-14 pr-6 rounded-2xl bg-white/5 border border-white/10 text-white font-bold placeholder-slate-700 focus:border-accent/40 focus:bg-white/[0.08] transition-all outline-none"
                    maxLength={10}
                    placeholder="10-Digit Number"
                    value={formData.mobile}
                    onFocus={() => handleFocus('mobile')}
                    onBlur={() => handleBlur('mobile')}
                    onChange={(e) => handleInputChange('mobile', e.target.value)}
                  />
                )}
                {renderInputWrapper("email", Mail, "Comms Channel",
                  <input
                    type="email"
                    className="w-full h-16 pl-14 pr-6 rounded-2xl bg-white/5 border border-white/10 text-white font-bold placeholder-slate-700 focus:border-accent/40 focus:bg-white/[0.08] transition-all outline-none"
                    placeholder="Email Address"
                    value={formData.email}
                    onFocus={() => handleFocus('email')}
                    onBlur={() => handleBlur('email')}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                )}
              </div>

              {renderInputWrapper("message", MessageSquare, "Gratitude Intel",
                <>
                  <textarea
                    className="w-full h-48 pl-14 pr-6 py-6 rounded-2xl bg-white/5 border border-white/10 text-white font-bold placeholder-slate-700 focus:border-accent/40 focus:bg-white/[0.08] transition-all outline-none resize-none"
                    placeholder="Write your heart out to our heroes..."
                    value={formData.message}
                    onFocus={() => handleFocus('message')}
                    onBlur={() => handleBlur('message')}
                    onChange={handleMessageChange}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        // Create a synthetic event or just call handleSubmit directly
                        handleSubmit(e as any);
                      }
                    }}
                  />
                  <div className="absolute right-6 bottom-4 flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${charCount > maxChars * 0.9 ? 'bg-red-500 animate-ping' : 'bg-accent/40'}`} />
                    <span className={`text-[9px] font-black tracking-widest ${charCount > maxChars * 0.9 ? 'text-red-500' : 'text-slate-600'}`}>
                      {charCount} / {maxChars} BYTES
                    </span>
                  </div>
                </>
              )}

              <AnimatePresence>
                {errors.submit && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-500 mt-2 mb-4"
                  >
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{errors.submit}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="pt-4"
              >
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-20 rounded-2xl bg-accent text-navy font-black text-xs uppercase tracking-[0.3em] shadow-[0_12px_24px_rgba(245,158,11,0.2)] hover:bg-white transition-all group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
                  {isSubmitting ? (
                    <motion.div 
                      animate={{ rotate: 360 }} 
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-navy/30 border-t-navy rounded-full"
                    />
                  ) : (
                    <span className="relative flex items-center justify-center gap-4">
                      Initiate Transmission <Send className="w-5 h-5 -rotate-45" />
                    </span>
                  )}
                </Button>
              </motion.div>
            </form>

            <div className="mt-12 flex flex-col items-center gap-6">
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-6 h-1 bg-white/5 rounded-full" />)}
              </div>
              <div className="flex items-start gap-4 p-8 rounded-[2rem] bg-white/5 border border-white/5 group hover:border-accent/20 transition-all">
                <Shield className="w-6 h-6 text-accent mt-0.5" />
                <p className="text-[10px] font-bold text-slate-500 leading-relaxed uppercase tracking-widest">
                  Encryption Protocol Active. All reports are audited for mission integrity.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}