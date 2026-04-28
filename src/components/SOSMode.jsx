import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Wifi, Battery, Signal } from 'lucide-react';

const SOSMode = ({ onExit }) => {
  const [display, setDisplay] = useState('');
  const [sosActive, setSosActive] = useState(false);
  const [location, setLocation] = useState('00.0000, 00.0000');

  useEffect(() => {
    const timer = setTimeout(() => {
      setSosActive(true);
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => setLocation(`${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`),
          () => setLocation('Location Encrypted')
        );
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleKey = (val) => {
    if (val === 'C') setDisplay('');
    else if (val === '=') {
      try {
        setDisplay(eval(display).toString().substring(0, 10));
      } catch {
        setDisplay('Error');
      }
    } else {
      if (display.length < 10) setDisplay(prev => prev + val);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-black text-white overflow-hidden select-none">
      {/* Top Bar (Fake System Bar) */}
      <div className="flex justify-between items-center px-6 pt-4 pb-2">
        <span className="text-[10px] font-black tracking-widest text-gray-600">9:41 AM</span>
        <div className="flex items-center gap-2 text-gray-600">
          <Signal size={10} />
          <Wifi size={10} />
          <Battery size={10} />
        </div>
      </div>

      {/* Discreet Alert Status (Hard to see for intruders) */}
      <div className="h-6 px-6 flex justify-between items-center">
        {sosActive && (
          <div className="flex items-center gap-1.5 opacity-[0.03]">
            <div className="w-1 h-1 bg-red-600 rounded-full animate-ping"></div>
            <span className="text-[8px] font-black uppercase tracking-[0.3em]">SECURE_TRANS_UP_4421</span>
          </div>
        )}
        <button onClick={onExit} className="opacity-0 w-10 h-10 cursor-default"></button>
      </div>

      {/* Calculator Display */}
      <div className="flex-1 flex flex-col items-end justify-end px-8 pb-8">
        <span className="text-[10px] font-mono text-gray-800 mb-2 tracking-widest uppercase">{location}</span>
        <div className="text-7xl font-extralight tracking-tighter truncate w-full text-right leading-none">
          {display || '0'}
        </div>
      </div>

      {/* Calculator Pad (Professional Grade) */}
      <div className="grid grid-cols-4 gap-3.5 p-6 bg-black">
        {['AC', '+/-', '%', '÷'].map((k, i) => (
          <button 
            key={k} 
            onClick={() => handleKey(k === 'AC' ? 'C' : k)} 
            className={`h-16 rounded-full text-xl font-medium transition-app active:scale-90 ${i === 3 ? 'bg-[#FF9F0A] text-white' : 'bg-[#A5A5A5] text-black'}`}
          >
            {k}
          </button>
        ))}
        {['7', '8', '9', '×'].map((k, i) => (
          <button 
            key={k} 
            onClick={() => handleKey(k === '×' ? '*' : k)} 
            className={`h-16 rounded-full text-2xl font-medium transition-app active:scale-90 ${i === 3 ? 'bg-[#FF9F0A] text-white' : 'bg-[#333333] text-white'}`}
          >
            {k}
          </button>
        ))}
        {['4', '5', '6', '-'].map((k, i) => (
          <button 
            key={k} 
            onClick={() => handleKey(k)} 
            className={`h-16 rounded-full text-2xl font-medium transition-app active:scale-90 ${i === 3 ? 'bg-[#FF9F0A] text-white' : 'bg-[#333333] text-white'}`}
          >
            {k}
          </button>
        ))}
        {['1', '2', '3', '+'].map((k, i) => (
          <button 
            key={k} 
            onClick={() => handleKey(k)} 
            className={`h-16 rounded-full text-2xl font-medium transition-app active:scale-90 ${i === 3 ? 'bg-[#FF9F0A] text-white' : 'bg-[#333333] text-white'}`}
          >
            {k}
          </button>
        ))}
        <button onClick={() => handleKey('0')} className="col-span-2 h-16 rounded-full bg-[#333333] text-white text-2xl font-medium text-left px-8 transition-app active:scale-95">
          0
        </button>
        <button onClick={() => handleKey('.')} className="h-16 rounded-full bg-[#333333] text-white text-2xl font-medium transition-app active:scale-90">
          .
        </button>
        <button onClick={() => handleKey('=')} className="h-16 rounded-full bg-[#FF9F0A] text-white text-3xl font-medium transition-app active:scale-90">
          =
        </button>
      </div>

      {/* Secret Exit Trigger (Bottom Left Corner) */}
      <div 
        onClick={onExit}
        className="fixed bottom-0 left-0 w-12 h-12 z-50 opacity-0 cursor-default"
      />
    </div>
  );
};

export default SOSMode;
