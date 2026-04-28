import React from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertCircle, Phone, MapPin, Wifi, Battery } from 'lucide-react';

const Home = ({ onHelp, onSOS, onContacts }) => {
  return (
    <div className="flex-1 flex flex-col p-6 bg-slate-50/50">
      {/* Top Status Bar (Professional App Style) */}
      <div className="w-full flex justify-between items-center mb-10 pt-4 px-2">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">System Secure</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">LifeLine</h1>
        </div>
        <div className="flex gap-3">
          <motion.div whileTap={{ scale: 0.9 }} className="p-3 bg-white rounded-2xl premium-shadow border border-slate-100 flex items-center justify-center">
            <Wifi size={16} className="text-slate-400" />
          </motion.div>
          <motion.div whileTap={{ scale: 0.9 }} className="p-3 bg-white rounded-2xl premium-shadow border border-slate-100 flex items-center justify-center">
            <Battery size={16} className="text-slate-400" />
          </motion.div>
        </div>
      </div>

      {/* Main SOS Core */}
      <div className="flex-1 flex flex-col items-center justify-center -mt-12">
        <div className="relative cursor-pointer" onClick={onHelp}>
          {/* Professional Pulsing Ring */}
          <motion.div 
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.1, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-[-40px] border border-red-200 rounded-full"
          />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.05, 0.2] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="absolute inset-[-20px] bg-red-100 rounded-full"
          />
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.94 }}
            className="relative w-64 h-64 bg-red-600 rounded-[60px] flex flex-col items-center justify-center text-white sos-glow z-10 border-[12px] border-white shadow-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
            <div className="bg-white/20 p-4 rounded-3xl mb-4 backdrop-blur-md">
              <AlertCircle size={48} className="text-white" />
            </div>
            <span className="text-4xl font-black tracking-tighter leading-none mb-1">EMERGENCY</span>
            <span className="text-[11px] font-black opacity-60 uppercase tracking-[0.2em]">Secure Help</span>
          </motion.button>
        </div>
        
        <div className="mt-16 flex items-center gap-3 bg-white py-3 px-5 rounded-full premium-shadow border border-slate-100">
          <MapPin size={14} className="text-red-500" />
          <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Location: GPS ACTIVE</span>
        </div>
      </div>

      {/* Bottom Actions Dashboard */}
      <div className="grid grid-cols-2 gap-4 mt-8 pb-4">
        <motion.button 
          whileTap={{ scale: 0.97 }}
          onClick={onSOS}
          className="col-span-2 py-5 bg-slate-900 text-white rounded-[32px] font-black flex items-center justify-center gap-3 shadow-2xl shadow-slate-200 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-transparent"></div>
          <Shield size={20} className="text-red-500" />
          <span className="uppercase tracking-widest text-sm">Activate Stealth SOS</span>
        </motion.button>
        
        <p className="col-span-2 text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] mt-2">
          Discreet Activation: 5X Quick Taps
        </p>
      </div>
    </div>
  );
};

export default Home;
