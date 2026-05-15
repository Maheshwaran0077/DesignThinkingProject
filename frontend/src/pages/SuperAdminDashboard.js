import React, { useState, useEffect, useCallback } from 'react';
import { 
  UserPlus, ShieldCheck, Users, X, Mail, Hash, 
  Calendar, Lock, Briefcase, Clock, ChevronRight, 
  History
} from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/users';

const SuperAdminDashboard = () => {
  const [modalConfig, setModalConfig] = useState({ isOpen: false, title: '', role: '' });
  const [logs, setLogs] = useState([]); 
  const [loadingLogs, setLoadingLogs] = useState(true);

  const [formData, setFormData] = useState({
    name: '', dob: '', employeeId: '', gmail: '',
    password: '', department: 'Q', shift: '1'      
  });

  const getAuthConfig = () => {
    const storedData = localStorage.getItem('userInfo');
    if (!storedData) return null;
    const token = JSON.parse(storedData)?.token;
    return { headers: { Authorization: `Bearer ${token}`, 'Cache-Control': 'no-cache' } };
  };

  const fetchLogs = useCallback(async (isSilent = false) => {
    if (!isSilent) setLoadingLogs(true);
    const config = getAuthConfig();
    if (!config) { if (!isSilent) setLoadingLogs(false); return; }

    try {
      const response = await axios.get(`${API_BASE_URL}/all-access-logs`, config);
      setLogs(response.data || []);
    } catch (err) {
      console.error("Fetch Error:", err.response?.data || err.message);
      setLogs([]); 
    } finally {
      if (!isSilent) setLoadingLogs(false);
    }
  }, []);

  useEffect(() => {
    fetchLogs(); // Initial fetch with loading state
    
    // Set up auto-refresh every 5 seconds for LIVE tracking
    const intervalId = setInterval(() => {
      fetchLogs(true); // Silent fetch without triggering loading spinner
    }, 5000);
    
    return () => clearInterval(intervalId);
  }, [fetchLogs]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const openModal = (title, role) => {
    setFormData({
        name: '', dob: '', employeeId: '', gmail: '', password: '',
        department: role === 'hod' ? 'ALL' : 'Q',
        shift: role === 'hod' ? 'NONE' : '1'
    });
    setModalConfig({ isOpen: true, title, role });
  };

  const handleCreateUser = async () => {
    const config = getAuthConfig();
    if (!config) return alert("Session expired.");
    try {
      const payload = { 
        ...formData, 
        role: modalConfig.role,
        department: modalConfig.role === 'hod' ? 'ALL' : formData.department,
        shift: modalConfig.role === 'hod' ? 'NONE' : formData.shift
      };
      await axios.post(`${API_BASE_URL}/register`, payload, config);
      alert(`User Created!`);
      setModalConfig({ ...modalConfig, isOpen: false });
      fetchLogs();
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || "Error"));
    }
  };

  const formatTime = (timeString) => {
    if (!timeString) return null;
    return new Date(timeString).toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 border-b border-emerald-100 pb-6 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-emerald-900 uppercase tracking-tighter italic">Industrial <span className="text-emerald-500">.</span>OS</h1>
            <p className="text-emerald-600 font-bold uppercase tracking-widest text-[10px]">Session Controller</p>
          </div>
          <button onClick={fetchLogs} className="bg-white border p-3 rounded-xl shadow-sm hover:bg-emerald-50 transition-all active:scale-95">
            <Clock size={20} className={`text-emerald-600 ${loadingLogs ? 'animate-spin' : ''}`} />
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <AdminCard title="HODs" desc="Global Department Access" icon={<ShieldCheck/>} color="bg-emerald-700" onClick={() => openModal("Register HOD", "hod")} />
          <AdminCard title="Supervisors" desc="Floor Tracking & Logs" icon={<UserPlus/>} color="bg-emerald-900" onClick={() => openModal("Register Supervisor", "supervisor")} />
          <AdminCard title="Employees" desc="General Staff Management" icon={<Users/>} color="bg-green-500" onClick={() => openModal("Register Employee", "employee")} />
        </div>

        <div className="bg-white rounded-[2rem] shadow-xl border border-emerald-100 overflow-hidden">
          <div className="p-6 border-b border-emerald-50 bg-emerald-50/20">
            <h2 className="text-xl font-black text-emerald-900 uppercase flex items-center gap-2 tracking-tight">
              <History className="text-emerald-600" /> Live Session Tracker
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-0">
              <thead>
                <tr className="bg-emerald-900 text-white text-[10px] uppercase font-black tracking-widest">
                  <th className="p-5">User Profile</th>
                  <th className="p-5 text-center">Dept / Shift</th>
                  <th className="p-5 text-center">Login Time</th>
                  <th className="p-5 text-center">Logout Time</th>
                  <th className="p-5 text-right">Access Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-50">
                {loadingLogs ? (
                  <tr><td colSpan="5" className="p-20 text-center animate-pulse text-emerald-600 font-bold uppercase">Fetching system logs...</td></tr>
                ) : (
                  logs.map((log) => {
                    // Logic fix: It's only Online if status is 'active' AND logoutTime is strictly null
                    const isActive = log.status === 'active' && !log.logoutTime;

                    return (
                      <tr key={log._id} className="hover:bg-emerald-50/30 transition-colors border-b border-slate-50">
                        <td className="p-5">
                          <div className="flex flex-col">
                            <span className="font-black text-emerald-950 text-sm uppercase">{log.name}</span>
                            <span className="text-[10px] text-emerald-600/60 font-bold">{log.employeeId}</span>
                          </div>
                        </td>
                        <td className="p-5 text-center">
                          <div className="flex gap-1 justify-center">
                             <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[9px] font-black">{log.department}</span>
                             {log.shift !== 'NONE' && <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded text-[9px] font-black uppercase">S-{log.shift}</span>}
                          </div>
                        </td>
                        <td className="p-5 text-xs font-bold text-slate-600 text-center">
                          {formatTime(log.loginTime) || '---'}
                        </td>
                        <td className="p-5 text-xs font-bold text-slate-600 text-center">
                          {/* If logoutTime exists, format it. If not, check if session is still active */}
                          {log.logoutTime ? formatTime(log.logoutTime) : (isActive ? '---' : 'Terminated')}
                        </td>
                        <td className="p-5 text-right">
                          <span className={`text-[9px] font-black uppercase px-3 py-1.5 rounded-lg border transition-all ${
                            isActive 
                            ? 'bg-blue-50 text-blue-700 border-blue-100 animate-pulse' 
                            : 'bg-emerald-50 text-emerald-800 border-emerald-100'
                          }`}>
                            {isActive ? 'Online' : 'Recorded'}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {modalConfig.isOpen && (
           <div className="fixed inset-0 bg-emerald-950/70 backdrop-blur-sm flex items-center justify-center z-[150] p-4">
              <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden border border-emerald-50">
                <div className="bg-emerald-900 p-8 flex justify-between items-center text-white">
                  <div>
                    <h3 className="font-black uppercase tracking-widest">{modalConfig.title}</h3>
                    <p className="text-[10px] opacity-60 font-bold uppercase tracking-tighter">Enter credential parameters</p>
                  </div>
                  <button onClick={() => setModalConfig({ ...modalConfig, isOpen: false })}><X/></button>
                </div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormInput icon={<UserPlus size={18}/>} name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} fullWidth />
                    <FormInput icon={<Calendar size={18}/>} name="dob" type="date" value={formData.dob} onChange={handleChange} />
                    <FormInput icon={<Hash size={18}/>} name="employeeId" placeholder="Employee ID" value={formData.employeeId} onChange={handleChange} />
                    <FormInput icon={<Mail size={18}/>} name="gmail" placeholder="Email Address" value={formData.gmail} onChange={handleChange} fullWidth />
                    <FormInput icon={<Lock size={18}/>} name="password" type="password" placeholder="Set Access Password" value={formData.password} onChange={handleChange} fullWidth />
                    <button onClick={handleCreateUser} className="md:col-span-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 rounded-2xl uppercase tracking-widest shadow-lg active:scale-95 mt-2">Generate Node Credentials</button>
                </div>
              </div>
           </div>
        )}
      </div>
    </div>
  );
};

const AdminCard = ({ title, desc, icon, color, onClick }) => (
  <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm cursor-pointer group hover:shadow-lg transition-all" onClick={onClick}>
    <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-all`}>{icon}</div>
    <h2 className="font-black text-emerald-950 uppercase tracking-tight">{title}</h2>
    <p className="text-emerald-600/70 text-[10px] font-bold uppercase mt-1">{desc}</p>
  </div>
);

const FormInput = ({ icon, name, placeholder, type = "text", value, onChange, fullWidth }) => (
  <div className={`relative ${fullWidth ? 'md:col-span-2' : ''}`}>
    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600">{icon}</div>
    <input 
      name={name} type={type} value={value} placeholder={placeholder} 
      onChange={onChange} 
      className="w-full py-3.5 pl-12 pr-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl text-sm font-semibold outline-none focus:ring-2 focus:ring-emerald-500" 
    />
  </div>
);

export default SuperAdminDashboard;