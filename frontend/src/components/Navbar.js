import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { LogOut, Cpu, Settings } from 'lucide-react';

const DEPT_SHORT = { fg: 'FG WAREHOUSE', pm: 'PM WAREHOUSE', rm: 'RM WAREHOUSE' };

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('userInfo'));

  const pathParts = location.pathname.split('/').filter(Boolean);
  let currentDept = null;
  if (['fg', 'pm', 'rm'].includes(pathParts[0])) {
    currentDept = pathParts[0];
  } else if (pathParts[2] && ['fg', 'pm', 'rm'].includes(pathParts[2])) {
    currentDept = pathParts[2];
  }

  const handleLogout = async () => {
    try {
      if (user?.employeeId) {
        await fetch('http://localhost:5000/api/users/logout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ employeeId: user.employeeId }),
        });
      }
    } catch (e) {
      console.error('Logout API error:', e);
    } finally {
      localStorage.removeItem('userInfo');
      window.dispatchEvent(new Event('storage'));
      navigate('/login');
    }
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white sticky top-0 z-50">

      {/* LEFT: Branding & Breadcrumbs */}
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-[#0f172a] p-2 rounded-xl text-white">
            <Cpu size={24} strokeWidth={2.5} />
          </div>
          <span className="text-2xl font-black italic tracking-tighter text-[#0f172a]">
            INDUSTRIAL<span className="text-[#0ea5e9] not-italic">.OS</span>
          </span>
        </Link>

        {/* Dynamic Breadcrumbs - Pill Style */}
        {currentDept && (
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
            <span className="text-[10px] font-black tracking-[0.2em] text-slate-300">ROOT</span>
            <span className="text-slate-300 text-xs">/</span>
            <span className="text-[10px] font-black tracking-[0.15em] text-[#475569]">
              {DEPT_SHORT[currentDept] || currentDept.toUpperCase()}
            </span>
          </div>
        )}
      </div>

      {/* RIGHT: User Context & Actions */}
      <div className="flex items-center gap-6">
        {user ? (
          <>
            {/* Ops Console Button */}
            {(user.role === 'superadmin' || user.role === 'hod') && (
              <button
                onClick={() => navigate(user.role === 'superadmin' ? '/admin' : '/hod-dashboard')}
                className="flex items-center gap-2 bg-[#0f172a] text-white px-5 py-2.5 rounded-full font-black text-[11px] uppercase tracking-widest hover:bg-slate-800 transition shadow-lg shadow-slate-200"
              >
                <Settings size={14} strokeWidth={3} />
                OPS CONSOLE
              </button>
            )}

            <div className="flex items-center gap-4 border-l pl-6 border-slate-100">
              <div className="text-right">
                <p className="text-[10px] font-black text-[#0ea5e9] uppercase tracking-widest leading-none mb-1">
                  {user.role}
                </p>
                <p className="text-sm font-black text-[#0f172a] tracking-tight">
                  {user.name}
                </p>
              </div>

              {/* Specific Pink Logout Icon Button */}
              <button
                onClick={handleLogout}
                className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition border border-red-100/50"
              >
                <LogOut size={20} strokeWidth={2.5} />
              </button>
            </div>
          </>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className="bg-[#0f172a] text-white px-6 py-2 rounded-full font-bold text-sm"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;