import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import CircularTracker from './components/CircularTracker';
import QualityPage from './pages/Quality'; 
import SafetyPage from './pages/Safety'; 
import Health from './pages/Health'; 
import LoginPage from './pages/LoginPage';
import Delivery from './pages/Delivery';
import Idea from './pages/Idea';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import HodDashboard from './pages/HodDashboard';
import ShiftPickerPage from './pages/ShiftPickerPage';

// --- CLEAN LIGHT DESIGN TOKENS ---
export const DEPARTMENTS = [
  { key: 'fg', name: 'Finished Good Material', short: 'FG', color: 'cyan', icon: '📦' },
  { key: 'pm', name: 'Packing Material', short: 'PM', color: 'blue', icon: '♻️' },
  { key: 'rm', name: 'Raw Material', short: 'RM', color: 'indigo', icon: '🏗️' },
  { key: 'pp', name: 'Primary Packing', short: 'PP', color: 'violet', icon: '⚙️' },
  { key: 'pop', name: 'Post Production', short: 'POP', color: 'fuchsia', icon: '🔍' },
];

const DEPT_THEMES = {
  cyan: 'bg-cyan-50 border-cyan-100 text-cyan-700 shadow-sm hover:shadow-cyan-200/50',
  blue: 'bg-blue-50 border-blue-100 text-blue-700 shadow-sm hover:shadow-blue-200/50',
  indigo: 'bg-indigo-50 border-indigo-100 text-indigo-700 shadow-sm hover:shadow-indigo-200/50',
  violet: 'bg-violet-50 border-violet-100 text-violet-700 shadow-sm hover:shadow-violet-200/50',
  fuchsia: 'bg-fuchsia-50 border-fuchsia-100 text-fuchsia-700 shadow-sm hover:shadow-fuchsia-200/50',
};

export const MODULES = [
  { key: 'q', label: 'Quality', letter: 'Q', theme: 'text-cyan-600 border-cyan-200 bg-white shadow-lg shadow-cyan-100/50' },
  { key: 'd', label: 'Delivery', letter: 'D', theme: 'text-blue-600 border-blue-200 bg-white shadow-lg shadow-blue-100/50' },
  { key: 's', label: 'Safety', letter: 'S', theme: 'text-amber-600 border-amber-200 bg-white shadow-lg shadow-amber-100/50' },
  { key: 'h', label: 'Health', letter: 'H', theme: 'text-rose-600 border-rose-200 bg-white shadow-lg shadow-rose-100/50' },
];

const VALID_DEPTS = ['fg', 'pm', 'rm','pp','pop'];
const VALID_MODULES = ['q', 'd', 's', 'h'];

// ─────────────────────────────────────────────
// DASHBOARD: High-Contrast Light Layout
// ─────────────────────────────────────────────
const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900 overflow-x-hidden pb-20">
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-[400px] bg-slate-900 -z-10" />

      <div className="max-w-[1400px] mx-auto px-8 pt-12">
        <header className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <h1 className="text-7xl font-black tracking-tighter italic text-pretty">Operational<span className="text-cyan-400">.</span>Intelligence </h1>
            <p className="text-slate-400 font-mono mt-2 tracking-[0.3em] uppercase text-xs font-bold">Industrial Intelligence Interface</p>
          </motion.div>
          
          <motion.div 
            initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex gap-8"
          >
            <div className="text-right">
              <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">Network Status</p>
              <p className="text-emerald-400 font-mono text-sm uppercase font-bold">● Operational</p>
            </div>
          </motion.div>
        </header>

        <div className="grid grid-cols-12 gap-8">
          <motion.div 
            whileHover={{ y: -5 }}
            onClick={() => navigate('/i')}
            className="col-span-12 lg:col-span-8 bg-white border border-slate-200 rounded-[3rem] p-12 relative overflow-hidden cursor-pointer group shadow-xl shadow-slate-200/60"
          >
            <div className="relative z-10">
              <h3 className="text-cyan-600 font-mono font-bold text-sm tracking-widest uppercase mb-4">Innovation Engine</h3>
              <h2 className="text-6xl font-black leading-none mb-6 tracking-tighter text-slate-900 uppercase">Ideation & SOS Hub </h2>
              <p className="text-slate-500 max-w-md text-lg leading-relaxed mb-8">
                Share and track innovative ideas to drive continuous manufacturing excellence.
              </p>
              <button className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-cyan-600 transition-all shadow-lg">
                Submit New Idea
              </button>
            </div>
            <div className="absolute right-[-2%] top-[-5%] text-[18rem] font-black opacity-[0.03] group-hover:opacity-[0.06] transition-opacity select-none italic pointer-events-none">
              SYNC
            </div>
          </motion.div>

          <div className="col-span-12 lg:col-span-4 bg-white border border-slate-200 rounded-[3rem] p-10 flex flex-col justify-center shadow-xl shadow-slate-200/60">
             <div className="space-y-6">
                <h3 className="text-slate-900 font-black text-2xl mb-6 tracking-tight">System Monitor</h3>
                {MODULES.map(m => (
                  <div key={m.key} className="flex items-center justify-between group">
                    <span className="text-slate-400 font-mono text-xs font-bold uppercase tracking-widest">{m.label}</span>
                    <div className="h-[1px] flex-grow mx-4 bg-slate-100 group-hover:bg-cyan-200 transition-colors" />
                    <span className="text-slate-900 font-mono text-xs font-bold tracking-widest">STABLE</span>
                  </div>
                ))}
             </div>
          </div>

          <div className="col-span-12 grid grid-cols-1 md:grid-cols-5 gap-6 mt-4">
            {DEPARTMENTS.map((dept, i) => (
              <motion.div
                key={dept.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => navigate(`/${dept.key}`)}
                className="group cursor-pointer"
              >
                <div className={`h-full p-8 rounded-[2.5rem] border transition-all duration-500 ${DEPT_THEMES[dept.color]} hover:-translate-y-4 hover:shadow-2xl`}>
                   <div className="flex flex-col h-full justify-between gap-12">
                      <div className="text-4xl bg-white/60 w-16 h-16 flex items-center justify-center rounded-2xl border border-white">
                        {dept.icon}
                      </div>
                      <div>
                        <p className="font-mono text-[10px] font-black uppercase opacity-60 mb-1">{dept.short}</p>
                        <h4 className="text-xl font-black leading-tight tracking-tight uppercase">{dept.name}</h4>
                      </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

// ─────────────────────────────────────────────
// DEPT PAGE: Clean Interface
// ─────────────────────────────────────────────
const DeptPage = () => {
  const { dept } = useParams();
  const navigate = useNavigate();
  const deptInfo = DEPARTMENTS.find(d => d.key === dept) || { name: 'SYSTEM NODE' };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 p-6 md:p-12">
      <div className="max-w-[1400px] mx-auto">
        <nav className="flex justify-between items-center mb-16">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all">
              ←
            </div>
            <span className="font-mono text-[10px] font-bold tracking-[0.3em] uppercase text-slate-400">Back to Grid</span>
          </button>
          <div className="text-right">
            <h2 className="text-5xl font-black tracking-tighter uppercase text-slate-900">{deptInfo.name}</h2>
            <p className="text-cyan-600 font-mono text-[10px] font-bold tracking-[0.4em] uppercase mt-1">Terminal Active</p>
          </div>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {MODULES.map((mod, i) => (
            <motion.div
              key={mod.key}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => navigate(`/${dept}/${mod.key}`)}
              className="relative group cursor-pointer"
            >
              <div className={`p-10 rounded-[3.5rem] border transition-all duration-500 flex flex-col items-center ${mod.theme} hover:-translate-y-2`}>
                <div className="mb-12 relative">
                   <CircularTracker letter={mod.letter} daysData={Array(30).fill('none')} size={200} />
                </div>
                
                <h3 className="text-3xl font-black tracking-tight mb-2 uppercase text-slate-900">{mod.label}</h3>
                <div className="w-12 h-[3px] bg-slate-100 mb-8" />
                
                <button className="w-full py-4 rounded-2xl bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-cyan-600 transition-all shadow-lg">
                  Access Module
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- ROUTE HELPERS (Logic remains identical to your version) ---
const DeptRoute = ({ user }) => {
  const { dept } = useParams();
  if (!user) return <Navigate to="/login" />;
  if (!VALID_DEPTS.includes(dept)) return <Navigate to="/" />;
  return <DeptPage />;
};

const ShiftPickerRoute = ({ user }) => {
  const { dept, module } = useParams();
  if (!user) return <Navigate to="/login" />;
  if (!VALID_DEPTS.includes(dept) || !VALID_MODULES.includes(module)) return <Navigate to="/" />;
  return <ShiftPickerPage dept={dept} module={module} />;
};

const ModuleRoute = ({ user }) => {
  const { shift, dept, module } = useParams();
  if (!user) return <Navigate to="/login" />;
  if (!['1','2','3'].includes(shift) || !VALID_DEPTS.includes(dept) || !VALID_MODULES.includes(module)) {
    return <Navigate to="/" />;
  }
  if (module === 'q') return <QualityPage />;
  if (module === 'd') return <Delivery />;
  if (module === 's') return <SafetyPage />;
  if (module === 'h') return <Health />;
  return <Navigate to="/" />;      
}; 

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('userInfo')));

  useEffect(() => {
    const sync = () => setUser(JSON.parse(localStorage.getItem('userInfo')));
    window.addEventListener('storage', sync);
    window.addEventListener('loginStateChange', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('loginStateChange', sync);
    };
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-[#F8FAFC] font-sans selection:bg-cyan-100 selection:text-cyan-900">
        {user && <Navbar />}
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/login" element={user ? <Navigate to="/" /> : <LoginPage />} />
            <Route path="/" element={!user ? <Navigate to="/login" /> : <Dashboard />} />
            <Route path="/admin" element={user?.role === 'superadmin' ? <SuperAdminDashboard /> : <Navigate to="/" />} />
            <Route path="/hod-dashboard" element={user?.role === 'hod' ? <HodDashboard /> : <Navigate to="/" />} />
            <Route path="/i" element={user ? <Idea /> : <Navigate to="/login" />} />
            <Route path="/:dept" element={<DeptRoute user={user} />} />
            <Route path="/:dept/:module" element={<ShiftPickerRoute user={user} />} />
            <Route path="/shift/:shift/:dept/:module" element={<ModuleRoute user={user} />} />
            <Route path="*" element={<Navigate to={user ? '/' : '/login'} />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;