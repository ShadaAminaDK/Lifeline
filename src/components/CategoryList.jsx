import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Droplets, Flame, Wind, Activity, Zap, Search } from 'lucide-react';
import emergenciesData from '../data/emergencies.json';

const iconMap = {
  Drop: Droplets,
  Flame: Flame,
  Wind: Wind,
  Heart: Activity,
  Zap: Zap
};

const CategoryList = ({ onSelect, onBack }) => {
  return (
    <div className="flex-1 flex flex-col p-6 overflow-y-auto pb-28 bg-slate-50/50">
      <div className="flex flex-col gap-6 mb-8 pt-4">
        <div className="flex items-center gap-4">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={onBack} 
            className="p-3 rounded-2xl bg-white border border-slate-100 text-slate-600 premium-shadow"
          >
            <ChevronLeft size={20} />
          </motion.button>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Assistance</h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select relevant category</p>
          </div>
        </div>

        {/* Search Bar (Professional App Style) */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4 group-focus-within:text-red-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search symptoms or situation..."
            className="w-full bg-white border border-slate-100 p-4 pl-12 rounded-2xl premium-shadow outline-none focus:border-red-100 transition-all text-sm font-bold"
          />
        </div>
      </div>

      <motion.div 
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.05 } }
        }}
        className="grid gap-4"
      >
        {emergenciesData.map((item) => {
          const IconComponent = iconMap[item.icon] || Activity;
          return (
            <motion.button
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                show: { opacity: 1, scale: 1 }
              }}
              key={item.id}
              onClick={() => onSelect(item.id)}
              className="w-full bg-white p-4 rounded-[28px] border border-slate-100 flex items-center gap-5 text-left premium-shadow active-scale transition-app group"
            >
              <div className="bg-slate-50 p-4 rounded-[20px] group-hover:bg-red-50 transition-colors">
                <IconComponent className="w-7 h-7 text-slate-400 group-hover:text-red-600 transition-colors" />
              </div>
              <div className="flex-1">
                <h3 className="text-[17px] font-black text-slate-900 leading-tight">{item.title}</h3>
                <p className="text-[11px] font-black text-slate-300 uppercase tracking-wider mt-1">{item.description}</p>
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-10 p-6 bg-white rounded-[32px] border border-slate-100 premium-shadow relative overflow-hidden"
      >
        <div className="flex gap-4 items-center mb-3">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
            <Activity className="text-red-600 w-5 h-5" />
          </div>
          <h4 className="font-black text-slate-900">Safety Protocol</h4>
        </div>
        <p className="text-sm font-bold text-slate-400 leading-relaxed">
          Stay calm and follow instructions carefully. Your response time is critical for a positive outcome.
        </p>
      </motion.div>
    </div>
  );
};

export default CategoryList;
