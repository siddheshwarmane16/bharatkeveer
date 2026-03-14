import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Home, ArrowLeft, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 relative overflow-hidden">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg text-center relative z-10"
      >
        <div className="mb-12 relative">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-red-50 text-red-500 mb-8 border border-red-100 shadow-xl"
          >
            <ShieldAlert className="w-12 h-12" />
          </motion.div>
          
          <h1 className="text-9xl font-black text-navy leading-none tracking-tighter mb-4 opacity-10 absolute inset-0 -z-10 select-none">404</h1>
          <h2 className="text-4xl font-black text-navy uppercase tracking-tight mb-4">Area Restricted</h2>
          <p className="text-lg font-semibold text-slate-500 max-w-sm mx-auto leading-relaxed">
            You have strayed into an unmapped sector. Return to command base immediately.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/" className="w-full sm:w-auto">
            <Button className="w-full sm:w-auto btn-primary h-14 px-10 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3">
              <Home className="w-4 h-4" /> Base Camp
            </Button>
          </Link>
          <Button 
            variant="outline"
            onClick={() => window.history.back()}
            className="w-full sm:w-auto h-14 px-10 rounded-2xl border-slate-200 text-navy font-black uppercase tracking-widest text-xs hover:bg-slate-50 flex items-center justify-center gap-3"
          >
            <ArrowLeft className="w-4 h-4" /> Tactical Retreat
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 pt-10 border-t border-slate-100"
        >
          <div className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">Error Coordinate: Alpha-404-Delta</div>
        </motion.div>
      </motion.div>
    </div>
  );
}
