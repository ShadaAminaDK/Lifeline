import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Home as HomeIcon, Phone, Grid, BookOpen } from 'lucide-react';
import Home from './components/Home';
import CategoryList from './components/CategoryList';
import Guide from './components/Guide';
import SOSMode from './components/SOSMode';
import Contacts from './components/Contacts';
import emergenciesData from './data/emergencies.json';

function App() {
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home');
  const [selectedEmergency, setSelectedEmergency] = useState(null);
  const [tapCount, setTapCount] = useState(0);
  const [lastTapTime, setLastTapTime] = useState(0);

  useEffect(() => {
    // Initial splash screen timeout
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Stealth SOS Trigger: 5 taps quickly
  useEffect(() => {
    const handleGlobalClick = () => {
      const now = Date.now();
      if (now - lastTapTime < 500) {
        setTapCount(prev => prev + 1);
      } else {
        setTapCount(1);
      }
      setLastTapTime(now);

      if (tapCount + 1 >= 5) {
        setCurrentView('sos-mode');
        setTapCount(0);
      }
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [tapCount, lastTapTime]);

  const navigateTo = (view, data = null) => {
    setCurrentView(view);
    if (data) setSelectedEmergency(data);
    window.scrollTo(0, 0);
  };

  if (loading) {
    return (
      <div className="h-screen w-full bg-red-600 flex flex-col items-center justify-center text-white">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        >
          <Shield className="w-24 h-24" />
        </motion.div>
        <h1 className="text-3xl font-black mt-6 tracking-widest">LIFELINE</h1>
        <p className="mt-2 text-red-100 font-medium opacity-80">Always with you.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-red-100 overflow-x-hidden">
      <main className="max-w-md mx-auto min-h-screen relative flex flex-col pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="flex-1 flex flex-col"
          >
            {currentView === 'home' && (
              <Home onHelp={() => navigateTo('category-list')} onSOS={() => navigateTo('sos-mode')} onContacts={() => navigateTo('contacts')} />
            )}
            {currentView === 'category-list' && (
              <CategoryList onSelect={(id) => navigateTo('guide', id)} onBack={() => navigateTo('home')} />
            )}
            {currentView === 'guide' && (
              <Guide data={emergenciesData.find(e => e.id === selectedEmergency)} onBack={() => navigateTo('category-list')} />
            )}
            {currentView === 'sos-mode' && (
              <SOSMode onExit={() => navigateTo('home')} />
            )}
            {currentView === 'contacts' && (
              <Contacts onBack={() => navigateTo('home')} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Navigation Bar */}
        {currentView !== 'sos-mode' && (
          <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/80 backdrop-blur-xl border-t border-gray-100 px-6 py-3 flex justify-between items-center z-50">
            <NavIcon 
              active={currentView === 'home'} 
              icon={<HomeIcon size={24}/>} 
              label="Home" 
              onClick={() => navigateTo('home')} 
            />
            <NavIcon 
              active={currentView === 'category-list' || currentView === 'guide'} 
              icon={<BookOpen size={24}/>} 
              label="Guides" 
              onClick={() => navigateTo('category-list')} 
            />
            <NavIcon 
              active={currentView === 'contacts'} 
              icon={<Phone size={24}/>} 
              label="Contacts" 
              onClick={() => navigateTo('contacts')} 
            />
          </nav>
        )}
      </main>
    </div>
  );
}

const NavIcon = ({ active, icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-red-600 scale-110' : 'text-gray-400'}`}
  >
    {icon}
    <span className={`text-[10px] font-bold uppercase tracking-tighter ${active ? 'opacity-100' : 'opacity-0'}`}>
      {label}
    </span>
  </button>
);

export default App;
