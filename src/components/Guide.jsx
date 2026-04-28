import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Volume2, Square, Info, CheckCircle2 } from 'lucide-react';

const Guide = ({ data, onBack }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const speak = () => {
    if (!('speechSynthesis' in window)) {
      alert("Sorry, your browser doesn't support voice guidance.");
      return;
    }

    window.speechSynthesis.cancel();
    const textToRead = `${data.title}. ${data.description}. Steps: ${data.steps.join('. ')}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
  };

  if (!data) return null;

  return (
    <div className="flex-1 flex flex-col p-6 bg-slate-50/30 overflow-y-auto pb-28">
      <div className="flex items-center justify-between mb-10 pt-4">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={onBack} 
          className="p-3 rounded-2xl bg-white border border-slate-100 text-slate-600 premium-shadow"
        >
          <ChevronLeft size={20} />
        </motion.button>
        
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={isPlaying ? stopSpeech : speak}
          className={`flex items-center gap-2 px-5 py-3 rounded-[20px] font-black transition-all shadow-lg ${
            isPlaying 
            ? 'bg-red-600 text-white shadow-red-200' 
            : 'bg-white text-slate-900 border border-slate-100'
          }`}
        >
          {isPlaying ? <Square size={14} className="fill-current" /> : <Volume2 size={14} />}
          <span className="text-[10px] uppercase tracking-[0.2em]">{isPlaying ? 'Stop Audio' : 'Play Audio'}</span>
        </motion.button>
      </div>

      <header className="mb-12">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></div>
          <span className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em]">Critical Guide</span>
        </div>
        <h1 className="text-4xl font-black text-slate-900 leading-none mb-4 tracking-tighter italic">
          {data.title}
        </h1>
        <p className="text-lg text-slate-400 font-bold leading-tight">
          {data.description}
        </p>
      </header>

      <div className="relative space-y-8">
        {/* Timeline Connecting Line */}
        <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-slate-100"></div>

        {data.steps.map((step, index) => (
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            key={index} 
            className="relative flex gap-6 group"
          >
            <div className="flex-shrink-0 w-10 h-10 bg-white border-2 border-slate-100 text-slate-400 rounded-full flex items-center justify-center font-black text-sm z-10 group-hover:border-red-600 group-hover:text-red-600 transition-colors bg-white">
              {index + 1}
            </div>
            <div className="flex-1 bg-white p-5 rounded-[28px] border border-slate-100 premium-shadow group-hover:border-red-50 transition-colors">
              <p className="text-[16px] text-slate-800 leading-relaxed font-bold">
                {step}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-slate-900 rounded-[32px] flex items-center gap-5 shadow-2xl shadow-slate-200">
        <div className="bg-red-600 p-3 rounded-2xl shadow-lg shadow-red-900/20">
          <CheckCircle2 className="text-white w-6 h-6" />
        </div>
        <div>
          <h4 className="text-white font-black text-sm uppercase tracking-widest">Protocol Verified</h4>
          <p className="text-slate-500 text-[11px] font-bold mt-0.5">Stay with the patient until paramedics arrive.</p>
        </div>
      </div>
    </div>
  );
};

export default Guide;
