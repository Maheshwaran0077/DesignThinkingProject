import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Loader2, Eye, EyeOff, Cpu, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/api/users/login', { 
        gmail: email, 
        password: password 
      });
      
      const userData = {
        _id: res.data._id,
        role: res.data.role,
        department: res.data.department,
        name: res.data.name,
        employeeId: res.data.employeeId
      };

      localStorage.setItem('userInfo', JSON.stringify(userData));
      window.dispatchEvent(new Event("storage"));

      if (res.data.role === 'superadmin') {
        navigate('/admin');
      } else if (res.data.role === 'hod') {
        navigate('/hod-dashboard');
      } else {
        navigate('/');
      }

    } catch (err) {
      alert(err.response?.data?.message || "Invalid Credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans overflow-hidden">
      
      {/* LEFT SIDE: Brand & Context (Hidden on Mobile) */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative flex-col justify-between p-16">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="bg-cyan-500 p-2 rounded-lg">
              <Cpu size={28} className="text-slate-900" />
            </div>
            <span className="text-2xl font-black tracking-tighter italic text-white uppercase">
              Industrial<span className="text-cyan-400">.</span>OS
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-6xl font-black text-white leading-[0.9] uppercase tracking-tighter italic mb-6">
              Industrial <br />
              <span className="text-cyan-400">Operational</span> <br />
              Portal.
            </h1>
            <p className="text-slate-400 text-lg max-w-md font-medium leading-relaxed">
              Secure terminal access for tracking safety, quality, and delivery metrics across industrial nodes.
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 flex items-center gap-6 border-t border-white/5 pt-8">
           <div className="flex items-center gap-2">
              <ShieldCheck className="text-cyan-500" size={16} />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">AES-256 Encrypted</span>
           </div>
           <div className="w-1 h-1 rounded-full bg-slate-700" />
           <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">v6.2.0-Stable</span>
        </div>

        {/* Huge background text */}
        <div className="absolute -bottom-20 -left-10 text-[20rem] font-black text-white/[0.02] italic select-none pointer-events-none uppercase">
          Login
        </div>
      </div>

      {/* RIGHT SIDE: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-20 bg-[#F8FAFC]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <div className="mb-10 lg:hidden flex justify-center">
             <span className="text-2xl font-black italic text-slate-900 uppercase">Core<span className="text-cyan-600">.</span>OS</span>
          </div>

          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase italic leading-none">Industrial Login</h2>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-3">Please enter your credentials to sync</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-200 group-focus-within:bg-cyan-500 transition-colors rounded-l-lg" />
              <Mail className="absolute left-5 top-5 text-slate-400 group-focus-within:text-cyan-600" size={18} />
              <input 
                type="email" 
                placeholder="NETWORK EMAIL" 
                className="w-full pl-14 pr-4 py-5 bg-white border border-slate-200 rounded-xl font-mono text-sm focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all uppercase placeholder:text-slate-300 tracking-wider"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
              />
            </div>

            <div className="relative group">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-200 group-focus-within:bg-cyan-500 transition-colors rounded-l-lg" />
              <Lock className="absolute left-5 top-5 text-slate-400 group-focus-within:text-cyan-600" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="SECURE PASSWORD"
                className="w-full pl-14 pr-14 py-5 bg-white border border-slate-200 rounded-xl font-mono text-sm focus:outline-none focus:border-cyan-500/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-all tracking-widest placeholder:text-slate-300"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(p => !p)}
                className="absolute right-5 top-5 text-slate-300 hover:text-cyan-600 transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-cyan-600 text-white font-black py-5 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 uppercase tracking-[0.3em] text-xs shadow-xl shadow-slate-200 active:scale-[0.98] disabled:opacity-70 mt-8"
            >
              {loading ? <Loader2 className="animate-spin" /> : 'Login'}
            </button>
          </form>

          <div className="mt-12 text-center lg:text-left flex flex-col gap-2">
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
              Design Thinking Project / 2026
            </p>
            <p className="text-slate-300 text-[9px] font-mono tracking-tighter">
              PROPERTY OF BUGBOUNTY TEAM. UNAUTHORIZED ACCESS PROHIBITED.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;