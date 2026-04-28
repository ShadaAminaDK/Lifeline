import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Plus, Phone, Trash2, User, Heart, ShieldAlert } from 'lucide-react';

const Contacts = ({ onBack }) => {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('emergency_contacts');
    if (saved) setContacts(JSON.parse(saved));
  }, []);

  const saveContacts = (newContacts) => {
    setContacts(newContacts);
    localStorage.setItem('emergency_contacts', JSON.stringify(newContacts));
  };

  const addContact = (e) => {
    e.preventDefault();
    if (name && phone) {
      const newContacts = [...contacts, { id: Date.now(), name, phone }];
      saveContacts(newContacts);
      setName('');
      setPhone('');
      setShowAdd(false);
    }
  };

  const deleteContact = (id) => {
    const newContacts = contacts.filter(c => c.id !== id);
    saveContacts(newContacts);
  };

  const callNumber = (number) => {
    window.open(`tel:${number}`);
  };

  return (
    <div className="flex-1 flex flex-col p-6 overflow-y-auto pb-24">
      <div className="flex items-center gap-4 mb-8 pt-4">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={onBack} 
          className="p-3 rounded-2xl bg-gray-50 text-gray-600 active-scale"
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>
        <h1 className="text-2xl font-black text-gray-900">Emergency Contacts</h1>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <HelplineCard label="Ambulance" number="108" color="bg-red-600" onCall={() => callNumber('108')} />
        <HelplineCard label="Police" number="100" color="bg-blue-600" onCall={() => callNumber('100')} />
        <HelplineCard label="Fire" number="101" color="bg-orange-600" onCall={() => callNumber('101')} />
        <HelplineCard label="Women" number="1091" color="bg-purple-600" onCall={() => callNumber('1091')} />
        <HelplineCard label="Child Line" number="1098" color="bg-pink-600" onCall={() => callNumber('1098')} />
      </div>

      <div className="flex justify-between items-center mb-6">
        <h3 className="text-gray-400 font-black uppercase text-[10px] tracking-[0.2em]">Personal Circle</h3>
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAdd(!showAdd)}
          className="text-red-600 font-black text-xs flex items-center gap-1.5 bg-red-50 px-3 py-2 rounded-xl"
        >
          {showAdd ? 'Cancel' : <><Plus size={14}/> Add Contact</>}
        </motion.button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={addContact} 
            className="bg-gray-50 p-5 rounded-[28px] border border-gray-100 mb-8 space-y-5 overflow-hidden"
          >
            <div>
              <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest">Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-4 bg-white rounded-2xl border border-gray-100 outline-none focus:border-red-600 transition-app font-bold"
                placeholder="e.g. Guardian"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase tracking-widest">Phone</label>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-4 bg-white rounded-2xl border border-gray-100 outline-none focus:border-red-600 transition-app font-bold"
                placeholder="e.g. +1 000 000 0000"
                required
              />
            </div>
            <button type="submit" className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black shadow-lg shadow-gray-200 active-scale transition-app">
              Save Contact
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {contacts.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-100">
              <ShieldAlert className="w-10 h-10 text-gray-200" />
            </div>
            <p className="text-sm font-bold text-gray-400">Your trusted contacts will appear here.</p>
          </div>
        ) : (
          contacts.map((contact, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              key={contact.id} 
              className="bg-white p-5 rounded-[28px] border border-gray-100 flex justify-between items-center group active-scale transition-app"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center">
                  <User className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h4 className="font-black text-gray-900">{contact.name}</h4>
                  <p className="text-sm font-bold text-gray-400">{contact.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => callNumber(contact.phone)}
                  className="p-3 text-red-600 bg-red-50 rounded-2xl active-scale transition-app"
                >
                  <Phone size={20} />
                </button>
                <button 
                  onClick={() => deleteContact(contact.id)}
                  className="p-3 text-gray-300 hover:text-red-500 active-scale transition-app"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

const HelplineCard = ({ label, number, color, onCall }) => (
  <motion.div 
    whileTap={{ scale: 0.95 }}
    className={`${color} text-white p-5 rounded-[28px] shadow-lg flex flex-col justify-between h-32 relative overflow-hidden active-scale`}
  >
    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-8 -mt-8"></div>
    <div className="flex justify-between items-start z-10">
      <h2 className="text-[10px] font-black uppercase tracking-widest opacity-80">{label}</h2>
      <button onClick={onCall} className="p-2 bg-white/20 rounded-xl hover:bg-white/30 transition-app">
        <Phone size={14} />
      </button>
    </div>
    <p className="text-3xl font-black z-10 tracking-tighter">{number}</p>
  </motion.div>
);

export default Contacts;
