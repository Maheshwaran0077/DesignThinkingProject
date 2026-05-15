import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DEPARTMENTS, MODULES } from '../App';

const SHIFT_DATA = {
  '1': { 
    label: 'Morning', 
    time: '06:00 - 14:00', 
    accent: 'text-emerald-500', 
    bg: 'hover:bg-emerald-50',
    border: 'hover:border-emerald-200'
  },
  '2': { 
    label: 'Afternoon', 
    time: '14:00 - 22:00', 
    accent: 'text-blue-500', 
    bg: 'hover:bg-blue-50',
    border: 'hover:border-blue-200'
  },
  '3': { 
    label: 'Night', 
    time: '22:00 - 06:00', 
    accent: 'text-violet-500', 
    bg: 'hover:bg-violet-50',
    border: 'hover:border-violet-200'
  },
};

const ShiftPickerPage = ({ dept, module }) => {
  const navigate = useNavigate();

  const deptInfo = DEPARTMENTS.find(d => d.key === dept) || { name: dept?.toUpperCase(), short: dept?.toUpperCase() };
  const moduleInfo = MODULES.find(m => m.key === module) || { label: module?.toUpperCase(), letter: module?.toUpperCase() };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row overflow-hidden">
      
      {/* LEFT PILLAR: Status & Info */}
      <div className="w-full lg:w-[450px] bg-slate-900 p-12 flex flex-col justify-between text-white relative">
        <div className="relative z-10">
          <motion.button 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            onClick={() => navigate(`/${dept}`)}
            className="group flex items-center gap-3 text-slate-500 hover:text-cyan-400 transition-colors mb-20"
          >
            <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
            <span className="font-mono text-[10px] font-bold tracking-[0.3em] uppercase">Return to {deptInfo.short}</span>
          </motion.button>

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-cyan-400 font-mono text-[10px] font-black uppercase tracking-[0.4em] mb-4">Shift Configuration</p>
            <h1 className="text-7xl font-black italic tracking-tighter leading-none mb-6">
              {moduleInfo.label}<span className="text-cyan-400">.</span>
            </h1>
            <div className="h-1 w-20 bg-white/10 mb-8" />
            <p className="text-slate-400 text-lg leading-relaxed max-w-xs">
              Synchronize the terminal with the current production cycle.
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 border-t border-white/5 pt-8">
          <div className="flex items-center gap-4">
             <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
             <p className="font-mono text-[10px] font-bold tracking-widest text-slate-500 uppercase">System Ready for Input</p>
          </div>
        </div>

        {/* Massive Background Decorative Letter */}
        <div className="absolute -bottom-20 -left-20 text-[25rem] font-black opacity-[0.03] select-none pointer-events-none italic">
          {moduleInfo.letter}
        </div>
      </div>

      {/* RIGHT PILLAR: Interaction Grid */}
      <div className="flex-grow bg-[#F8FAFC] p-8 lg:p-20 flex flex-col justify-center">
        <div className="max-w-4xl mx-auto w-full grid grid-cols-1 gap-6">
          {['1', '2', '3'].map((shift, i) => {
            const data = SHIFT_DATA[shift];
            return (
              <motion.button
                key={shift}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                onClick={() => navigate(`/shift/${shift}/${dept}/${module}`)}
                className={`group flex items-center justify-between p-10 rounded-[2.5rem] border border-slate-200 bg-white transition-all duration-300 shadow-sm ${data.bg} ${data.border} hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1`}
              >
                <div className="flex items-center gap-10">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center font-black text-5xl border-2 border-slate-100 group-hover:scale-110 transition-transform duration-500 ${data.accent} bg-slate-50`}>
                    {shift}
                  </div>
                  <div className="text-left">
                    <h3 className="text-3xl font-black text-slate-900 tracking-tight uppercase">{data.label}</h3>
                    <p className="text-slate-400 font-mono text-xs font-bold mt-1 tracking-widest">{data.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                   <span className="font-mono text-[10px] font-bold text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-[0.2em]">Initialize</span>
                   <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
                      →
                   </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <button 
            onClick={() => navigate('/')}
            className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em] hover:text-slate-900 transition-colors"
          >
            Root Neural Interface
          </button>
        </motion.div>
      </div>

    </div>
  );
};

export default ShiftPickerPage;